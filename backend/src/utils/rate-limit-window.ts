export interface RateLimitBucketInput {
  key: string;
  limit: number;
  windowMs: number;
}

export interface RateLimitBucketEntry {
  count: number;
  resetAt: number;
}

export interface RateLimitEvaluationResult {
  allowed: boolean;
  retryAfterSeconds: number;
  blockedKey: string | null;
  remaining: number;
  limit: number;
  count: number;
}

export interface RateLimitWindowStore {
  pruneExpired(nowMs: number): void;
  get(key: string): RateLimitBucketEntry | undefined;
  upsert(key: string, count: number, resetAt: number): void;
}

/**
 * Avalia atomicamente um conjunto de janelas de taxa (ex.: por IP e por IP + e-mail normalizado).
 * Se qualquer bucket já tiver atingido o limite dentro da janela ativa, rejeita sem estender
 * a janela nem incrementar outros buckets parcialmente.
 */
export function evaluateRateLimitWindow(
  store: RateLimitWindowStore,
  buckets: RateLimitBucketInput[],
  nowMs: number = Date.now()
): RateLimitEvaluationResult {
  store.pruneExpired(nowMs);

  let minRemaining = Number.POSITIVE_INFINITY;
  let primaryLimit = buckets[0]?.limit ?? 0;
  let primaryCount = 0;

  for (const bucket of buckets) {
    const existing = store.get(bucket.key);
    const activeCount = existing && existing.resetAt > nowMs ? existing.count : 0;

    if (activeCount >= bucket.limit) {
      const resetAt = existing ? existing.resetAt : nowMs + bucket.windowMs;
      const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - nowMs) / 1000));
      return {
        allowed: false,
        retryAfterSeconds,
        blockedKey: bucket.key,
        remaining: 0,
        limit: bucket.limit,
        count: activeCount,
      };
    }
  }

  for (let i = 0; i < buckets.length; i += 1) {
    const bucket = buckets[i];
    const existing = store.get(bucket.key);
    const active = existing && existing.resetAt > nowMs;
    const nextCount = active ? existing.count + 1 : 1;
    const nextResetAt = active ? existing.resetAt : nowMs + bucket.windowMs;

    store.upsert(bucket.key, nextCount, nextResetAt);

    const remaining = Math.max(0, bucket.limit - nextCount);
    if (remaining < minRemaining) {
      minRemaining = remaining;
      primaryLimit = bucket.limit;
      primaryCount = nextCount;
    }
  }

  return {
    allowed: true,
    retryAfterSeconds: 0,
    blockedKey: null,
    remaining: Number.isFinite(minRemaining) ? minRemaining : 0,
    limit: primaryLimit,
    count: primaryCount,
  };
}

export class MemoryRateLimitStore implements RateLimitWindowStore {
  private readonly map = new Map<string, RateLimitBucketEntry>();

  pruneExpired(nowMs: number): void {
    for (const [key, entry] of this.map.entries()) {
      if (entry.resetAt <= nowMs) {
        this.map.delete(key);
      }
    }
  }

  get(key: string): RateLimitBucketEntry | undefined {
    return this.map.get(key);
  }

  upsert(key: string, count: number, resetAt: number): void {
    this.map.set(key, { count, resetAt });
  }

  size(): number {
    return this.map.size;
  }
}
