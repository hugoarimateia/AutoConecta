import { httpServerHandler } from 'cloudflare:node';
import { env as cloudflareEnv } from 'cloudflare:workers';
import { createApp } from './app';
import { registerRuntimeEnvResolver, type WorkerBindings } from './config/runtime';

registerRuntimeEnvResolver(() => cloudflareEnv as unknown as WorkerBindings);

const app = createApp();
app.listen(8080);

const expressHandler = httpServerHandler({ port: 8080 });

const RATE_LIMITED_AUTH_PATHS = new Set(['/api/auth/login', '/api/auth/register']);

export default {
  async fetch(
    request: Request,
    env: WorkerBindings,
    ctx: ExecutionContext
  ): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      if (
        request.method.toUpperCase() === 'POST' &&
        RATE_LIMITED_AUTH_PATHS.has(url.pathname) &&
        env.AUTH_RATE_LIMITER
      ) {
        const clientIp =
          request.headers.get('cf-connecting-ip') ||
          request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
          'unknown';
        const outcome = await env.AUTH_RATE_LIMITER.limit({ key: `${url.pathname}:${clientIp}` });
        if (!outcome.success) {
          return new Response(
            JSON.stringify({
              error: 'Muitas tentativas em sequência. Aguarde um minuto.',
              code: 'TOO_MANY_REQUESTS',
            }),
            {
              status: 429,
              headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'private, no-store, no-cache, must-revalidate',
                'Retry-After': '60',
              },
            }
          );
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
