import { httpServerHandler } from 'cloudflare:node';
import { env as cloudflareEnv } from 'cloudflare:workers';
import { createApp } from './app';
import { registerRuntimeEnvResolver, type WorkerBindings } from './config/runtime';
import type { RateLimitBucketInput, RateLimitEvaluationResult } from './utils/rate-limit-window';

export { AuthRateLimiterDO } from './durable-objects/auth-rate-limiter.do';

registerRuntimeEnvResolver(() => cloudflareEnv as unknown as WorkerBindings);

const app = createApp();
app.listen(8080);

const expressHandler = httpServerHandler({ port: 8080 });

const RATE_LIMIT_CONFIG: Record<
  string,
  { action: string; ipLimit: number; ipEmailLimit: number; windowMs: number }
> = {
  '/api/auth/login': { action: 'login', ipLimit: 15, ipEmailLimit: 8, windowMs: 60_000 },
  '/api/auth/register': { action: 'register', ipLimit: 10, ipEmailLimit: 5, windowMs: 60_000 },
};

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function extractNormalizedEmail(request: Request): Promise<string | null> {
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return null;
  }
  const contentLength = request.headers.get('content-length');
  if (contentLength !== null && Number(contentLength) > 4096) {
    return null;
  }
  try {
    const parsed = (await request.clone().json()) as { email?: unknown } | null;
    if (parsed && typeof parsed.email === 'string') {
      const normalized = parsed.email.trim().toLowerCase();
      if (normalized.length > 0 && normalized.length <= 160) {
        return normalized;
      }
    }
  } catch {
    // Corpo JSON inválido segue para validação Zod no Express
  }
  return null;
}

function buildRateLimitResponse(retryAfterSeconds: number, limit?: number): Response {
  const safeRetryAfter = Math.max(1, Math.ceil(retryAfterSeconds));
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'private, no-store, no-cache, must-revalidate',
    'Retry-After': String(safeRetryAfter),
    'X-RateLimit-Remaining': '0',
  };
  if (typeof limit === 'number' && limit > 0) {
    headers['X-RateLimit-Limit'] = String(limit);
  }
  return new Response(
    JSON.stringify({
      error: `Muitas tentativas em sequência. Aguarde ${safeRetryAfter}s antes de tentar novamente.`,
      code: 'TOO_MANY_REQUESTS',
      retryAfterSeconds: safeRetryAfter,
    }),
    { status: 429, headers }
  );
}

function buildRateLimiterUnavailableResponse(): Response {
  return new Response(
    JSON.stringify({
      error: 'Serviço de proteção contra abuso temporariamente indisponível. Tente novamente em instantes.',
      code: 'RATE_LIMITER_UNAVAILABLE',
    }),
    {
      status: 503,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'private, no-store, no-cache, must-revalidate',
        'Retry-After': '30',
      },
    }
  );
}

export default {
  async fetch(
    request: Request,
    env: WorkerBindings,
    ctx: ExecutionContext
  ): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      const rule =
        request.method.toUpperCase() === 'POST' ? RATE_LIMIT_CONFIG[url.pathname] : undefined;

      if (rule) {
        // No runtime Cloudflare Workers, confia exclusivamente em cf-connecting-ip (ignora X-Forwarded-For do cliente)
        const trustedIp = request.headers.get('cf-connecting-ip')?.trim() || 'missing-cf-ip';
        const ipHash = await sha256Hex(trustedIp);

        // Camada 1: binding nativo na borda Cloudflare
        if (env.AUTH_RATE_LIMITER) {
          const edgeOutcome = await env.AUTH_RATE_LIMITER.limit({
            key: `${rule.action}:${ipHash}`,
          });
          if (!edgeOutcome.success) {
            return buildRateLimitResponse(Math.ceil(rule.windowMs / 1000), rule.ipLimit);
          }
        }

        // Camada 2: Durable Object com SQLite (consistência forte, atômica e distribuída)
        if (!env.AUTH_RATE_LIMITER_DO) {
          if (env.APP_ENV === 'staging' || env.APP_ENV === 'production') {
            return buildRateLimiterUnavailableResponse();
          }
        } else {
          try {
            const normalizedEmail = await extractNormalizedEmail(request);
            const buckets: RateLimitBucketInput[] = [
              {
                key: `${rule.action}:ip:${ipHash}`,
                limit: rule.ipLimit,
                windowMs: rule.windowMs,
              },
            ];
            if (normalizedEmail) {
              const ipEmailHash = await sha256Hex(`${trustedIp}|${normalizedEmail}`);
              buckets.push({
                key: `${rule.action}:ip_email:${ipEmailHash}`,
                limit: rule.ipEmailLimit,
                windowMs: rule.windowMs,
              });
            }

            const doId = env.AUTH_RATE_LIMITER_DO.idFromName(`${rule.action}:${ipHash}`);
            const stub = env.AUTH_RATE_LIMITER_DO.get(doId);
            const doResponse = await stub.fetch('https://auth-rate-limiter.internal/check-batch', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ buckets }),
            });

            if (!doResponse.ok) {
              return buildRateLimiterUnavailableResponse();
            }

            const decision = (await doResponse.json()) as RateLimitEvaluationResult;
            if (!decision.allowed) {
              return buildRateLimitResponse(decision.retryAfterSeconds, decision.limit);
            }
          } catch {
            // Fail-closed: nunca permite fallback para hashing/banco se proteção estiver indisponível
            return buildRateLimiterUnavailableResponse();
          }
        }
      }

      return expressHandler.fetch(request, env, ctx);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Assets binding indisponível.', { status: 500 });
  },
};
