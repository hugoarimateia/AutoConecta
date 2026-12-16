import path from 'node:path';
import dotenv from 'dotenv';
import { getRuntimeEnv } from './runtime';

// Carrega .env apenas em ambiente Node local; em Workers as variáveis vêm via bindings/secrets.
if (typeof process !== 'undefined' && process.env && !process.env.CLOUDFLARE_WORKER) {
  try {
    dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
  } catch {
    // Em bundles/ambientes sem filesystem tradicional, segue apenas com runtime env
  }
}

function readVar(name: keyof ReturnType<typeof getRuntimeEnv>, fallback?: string): string {
  const storeVal = getRuntimeEnv()[name];
  if (typeof storeVal === 'string' && storeVal.length > 0) {
    return storeVal;
  }
  const procVal = typeof process !== 'undefined' ? process.env?.[name as string] : undefined;
  if (typeof procVal === 'string' && procVal.length > 0) {
    return procVal;
  }
  return fallback ?? '';
}

function readRequired(name: keyof ReturnType<typeof getRuntimeEnv>): string {
  const val = readVar(name);
  if (!val) {
    throw new Error(`Variável de ambiente obrigatória ausente: ${String(name)}`);
  }
  return val;
}

export const env = {
  get APP_ENV(): string {
    return readVar('APP_ENV', this.NODE_ENV);
  },
  get NODE_ENV(): string {
    return readVar('NODE_ENV', 'development');
  },
  get PORT(): number {
    return Number(readVar('PORT', '3001'));
  },
  get FRONTEND_URL(): string {
    return readVar('FRONTEND_URL', 'http://localhost:5173');
  },
  get CORS_ALLOWED_ORIGINS(): string[] {
    const raw = readVar('CORS_ALLOWED_ORIGINS', '');
    if (!raw) {
      return [this.FRONTEND_URL];
    }
    return raw
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  },
  get DATABASE_URL(): string {
    return readVar('DATABASE_URL', '');
  },
  get SUPABASE_URL(): string {
    return readVar('SUPABASE_URL', '');
  },
  get SUPABASE_SECRET_KEY(): string {
    return readVar('SUPABASE_SECRET_KEY', '');
  },
  get SUPABASE_STORAGE_BUCKET(): string {
    return readVar('SUPABASE_STORAGE_BUCKET', 'instructor-documents');
  },
  get STORAGE_DRIVER(): 'supabase' | 'local' {
    const configured = readVar('STORAGE_DRIVER', '');
    if (configured === 'supabase' || configured === 'local') {
      return configured;
    }
    return this.SUPABASE_URL && this.SUPABASE_SECRET_KEY ? 'supabase' : 'local';
  },
  get JWT_SECRET(): string {
    return readRequired('JWT_SECRET');
  },
  get JWT_EXPIRES_IN(): string {
    return readVar('JWT_EXPIRES_IN', '12h');
  },
  get COOKIE_NAME(): string {
    return readVar('COOKIE_NAME', 'autoconecta_session');
  },
  get CSRF_COOKIE_NAME(): string {
    return readVar('CSRF_COOKIE_NAME', 'autoconecta_csrf');
  },
  get DEMO_MODE(): boolean {
    const raw = readVar('DEMO_MODE', 'false').toLowerCase();
    const explicitAppEnv = readVar('APP_ENV', '');
    if (explicitAppEnv === 'production' || (!explicitAppEnv && this.NODE_ENV === 'production')) {
      return false;
    }
    return raw === 'true';
  },
  get PLATFORM_FEE_PERCENT(): number {
    return Number(readVar('PLATFORM_FEE_PERCENT', '10'));
  },
  get TZ(): string {
    return readVar('TZ', 'America/Fortaleza');
  },
  get AUTH_HASH_FUNCTION_URL(): string {
    return readVar('AUTH_HASH_FUNCTION_URL', '');
  },
  get AUTH_HASH_INTERNAL_SECRET(): string {
    return readVar('AUTH_HASH_INTERNAL_SECRET', '');
  },
  get STORAGE_DIR(): string {
    return path.resolve(typeof __dirname === 'string' ? __dirname : '.', '../../storage');
  },
  get UPLOADS_DIR(): string {
    return path.resolve(this.STORAGE_DIR, 'uploads');
  },
  get DEMO_DOCS_DIR(): string {
    return path.resolve(this.STORAGE_DIR, 'demo');
  },
};
