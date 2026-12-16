import type { APIRequestContext, Page } from '@playwright/test';

/**
 * Anexa CF-Access-Client-Id e CF-Access-Client-Secret exclusivamente à origem
 * HTTPS configurada em E2E_BASE_URL, evitando envio a domínios externos.
 */
export function getScopedAccessHeaders(targetUrl: string): Record<string, string> | undefined {
  const clientId = process.env.CF_ACCESS_CLIENT_ID;
  const clientSecret = process.env.CF_ACCESS_CLIENT_SECRET;
  const baseURL = process.env.E2E_BASE_URL || 'http://127.0.0.1:8787';
  if (!clientId || !clientSecret) return undefined;

  try {
    const allowed = new URL(baseURL);
    const target = new URL(targetUrl, allowed);
    if (allowed.protocol === 'https:' && target.protocol === 'https:' && target.origin === allowed.origin) {
      return {
        'CF-Access-Client-Id': clientId,
        'CF-Access-Client-Secret': clientSecret,
      };
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export async function installOriginScopedAccessHeaders(page: Page): Promise<void> {
  const baseURL = process.env.E2E_BASE_URL || 'http://127.0.0.1:8787';
  let allowedOrigin: string | null = null;
  try {
    const parsed = new URL(baseURL);
    if (parsed.protocol === 'https:') allowedOrigin = parsed.origin;
  } catch {
    allowedOrigin = null;
  }
  const clientId = process.env.CF_ACCESS_CLIENT_ID;
  const clientSecret = process.env.CF_ACCESS_CLIENT_SECRET;
  if (!allowedOrigin || !clientId || !clientSecret) return;

  await page.route('**/*', async (route) => {
    const req = route.request();
    let reqOrigin: string | null = null;
    try {
      reqOrigin = new URL(req.url()).origin;
    } catch {
      reqOrigin = null;
    }
    if (reqOrigin === allowedOrigin) {
      await route.continue({
        headers: {
          ...req.headers(),
          'CF-Access-Client-Id': clientId,
          'CF-Access-Client-Secret': clientSecret,
        },
      });
      return;
    }
    await route.continue();
  });
}

export async function scopedApiGet(request: APIRequestContext, pathOrUrl: string) {
  const baseURL = process.env.E2E_BASE_URL || 'http://127.0.0.1:8787';
  const fullUrl = new URL(pathOrUrl, baseURL).toString();
  const headers = getScopedAccessHeaders(fullUrl);
  return request.get(fullUrl, headers ? { headers } : undefined);
}
