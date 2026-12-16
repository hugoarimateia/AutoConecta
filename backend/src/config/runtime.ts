import { AsyncLocalStorage } from 'node:async_hooks';
import type { Client, PoolClient } from 'pg';

export interface HyperdriveBinding {
  connectionString: string;
}

export interface RateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export interface DurableObjectIdLike {
  toString(): string;
}

export interface DurableObjectStubLike {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

export interface DurableObjectNamespaceLike {
  idFromName(name: string): DurableObjectIdLike;
  get(id: DurableObjectIdLike): DurableObjectStubLike;
}

export interface WorkerBindings {
  HYPERDRIVE?: HyperdriveBinding;
  AUTH_RATE_LIMITER?: RateLimitBinding;
  AUTH_RATE_LIMITER_DO?: DurableObjectNamespaceLike;
  ASSETS?: { fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response> };
  APP_ENV?: string;
  NODE_ENV?: string;
  PORT?: string;
  FRONTEND_URL?: string;
  CORS_ALLOWED_ORIGINS?: string;
  DATABASE_URL?: string;
  SUPABASE_URL?: string;
  SUPABASE_SECRET_KEY?: string;
  SUPABASE_STORAGE_BUCKET?: string;
  STORAGE_DRIVER?: string;
  JWT_SECRET?: string;
  JWT_EXPIRES_IN?: string;
  COOKIE_NAME?: string;
  CSRF_COOKIE_NAME?: string;
  DEMO_MODE?: string;
  PLATFORM_FEE_PERCENT?: string;
  TZ?: string;
  AUTH_HASH_FUNCTION_URL?: string;
  AUTH_HASH_INTERNAL_SECRET?: string;
  ALLOW_LOCAL_BCRYPT?: string;
}

export interface RequestRuntimeContext {
  bindings: WorkerBindings;
  pgClient?: PoolClient | Client;
  inTransaction?: boolean;
}

const runtimeStorage = new AsyncLocalStorage<RequestRuntimeContext>();
let workersEnvResolver: (() => WorkerBindings | undefined) | null = null;

export function registerRuntimeEnvResolver(resolver: () => WorkerBindings | undefined): void {
  workersEnvResolver = resolver;
}

export function runWithRuntimeContext<T>(bindings: WorkerBindings, fn: () => T): T {
  return runtimeStorage.run({ bindings }, fn);
}

export function getRequestRuntimeContext(): RequestRuntimeContext | undefined {
  return runtimeStorage.getStore();
}

export function getRuntimeEnv(): WorkerBindings {
  const store = runtimeStorage.getStore();
  if (store?.bindings && Object.keys(store.bindings).length > 0) {
    return store.bindings;
  }
  if (workersEnvResolver) {
    const resolved = workersEnvResolver();
    if (resolved) {
      return resolved;
    }
  }
  return (typeof process !== 'undefined' ? process.env : {}) as unknown as WorkerBindings;
}

export function isWorkersRuntime(): boolean {
  const env = getRuntimeEnv();
  return Boolean(env.HYPERDRIVE || env.ASSETS || workersEnvResolver !== null);
}
