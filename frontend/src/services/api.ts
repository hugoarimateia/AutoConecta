export class ApiError extends Error {
  public readonly status: number;
  public readonly code?: string;
  public readonly details?: unknown;

  constructor(message: string, status: number, code?: string, details?: unknown) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

let cachedCsrfToken: string | null = null;

export function setCsrfToken(token?: string | null) {
  if (token) cachedCsrfToken = token;
}

function readCookie(name: string): string | null {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function getCsrfToken(): string | null {
  return readCookie('autoconecta_csrf') || cachedCsrfToken;
}

const inFlightGets = new Map<string, Promise<unknown>>();

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const method = (options.method || 'GET').toUpperCase();

  // Deduplica exclusivamente requisições GET idênticas simultâneas em voo (nunca armazena cache pós-resposta)
  if (method === 'GET' && !options.signal) {
    const existing = inFlightGets.get(path);
    if (existing) {
      return existing as Promise<T>;
    }
  }

  const run = async (): Promise<T> => {
    const headers = new Headers(options.headers || {});

    const isFormData = options.body instanceof FormData;
    if (!isFormData && options.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
      const csrf = getCsrfToken();
      if (csrf) {
        headers.set('X-CSRF-Token', csrf);
      }
    }

    const response = await fetch(`/api${path}`, {
      ...options,
      method,
      headers,
      credentials: 'include',
    });

    const text = await response.text();
    let data: Record<string, unknown> | null = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = null;
      }
    }

    if (!response.ok) {
      const message =
        (data && typeof data.error === 'string' && data.error) ||
        `Erro HTTP ${response.status} ao comunicar com a API.`;
      throw new ApiError(
        message,
        response.status,
        data && typeof data.code === 'string' ? data.code : undefined,
        data?.details
      );
    }

    if (data && typeof data.csrfToken === 'string') {
      setCsrfToken(data.csrfToken);
    }

    return data as T;
  };

  if (method === 'GET' && !options.signal) {
    const promise = run().finally(() => {
      inFlightGets.delete(path);
    });
    inFlightGets.set(path, promise);
    return promise;
  }

  return run();
}
