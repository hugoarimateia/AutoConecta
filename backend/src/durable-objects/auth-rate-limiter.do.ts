import { DurableObject } from 'cloudflare:workers';
import {
  evaluateRateLimitWindow,
  type RateLimitBucketEntry,
  type RateLimitBucketInput,
  type RateLimitWindowStore,
} from '../utils/rate-limit-window';

interface RateLimitRow extends Record<string, unknown> {
  count: number;
  reset_at: number;
}

class SqliteRateLimitStore implements RateLimitWindowStore {
  constructor(private readonly sql: DurableObjectState['storage']['sql']) {}

  pruneExpired(nowMs: number): void {
    this.sql.exec('DELETE FROM rate_limits WHERE reset_at <= ?', nowMs);
  }

  get(key: string): RateLimitBucketEntry | undefined {
    const rows = this.sql
      .exec<RateLimitRow>(
        'SELECT count, reset_at FROM rate_limits WHERE bucket_key = ? LIMIT 1',
        key
      )
      .toArray();
    if (rows.length === 0) return undefined;
    return {
      count: Number(rows[0].count),
      resetAt: Number(rows[0].reset_at),
    };
  }

  upsert(key: string, count: number, resetAt: number): void {
    this.sql.exec(
      `INSERT INTO rate_limits (bucket_key, count, reset_at)
       VALUES (?, ?, ?)
       ON CONFLICT(bucket_key) DO UPDATE SET
         count = excluded.count,
         reset_at = excluded.reset_at`,
      key,
      count,
      resetAt
    );
  }
}

/**
 * Durable Object com armazenamento SQLite (compatível com plano Free Workers) para
 * rate limiting fortemente consistente e atômico por IP e por (IP + e-mail normalizado).
 */
export class AuthRateLimiterDO extends DurableObject {
  private readonly store: SqliteRateLimitStore;

  constructor(ctx: DurableObjectState, env: unknown) {
    super(ctx, env);
    this.ctx.storage.sql.exec(`
      CREATE TABLE IF NOT EXISTS rate_limits (
        bucket_key TEXT PRIMARY KEY,
        count INTEGER NOT NULL,
        reset_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_rate_limits_reset ON rate_limits(reset_at);
    `);
    this.store = new SqliteRateLimitStore(this.ctx.storage.sql);
  }

  async fetch(request: Request): Promise<Response> {
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { status: 405 });
    }

    const body = (await request.json().catch(() => null)) as {
      buckets?: RateLimitBucketInput[];
    } | null;

    if (!body || !Array.isArray(body.buckets) || body.buckets.length === 0) {
      return new Response(JSON.stringify({ error: 'Invalid rate-limit payload' }), { status: 400 });
    }

    const sanitizedBuckets: RateLimitBucketInput[] = body.buckets
      .filter(
        (b) =>
          b &&
          typeof b.key === 'string' &&
          b.key.length > 0 &&
          typeof b.limit === 'number' &&
          b.limit > 0 &&
          typeof b.windowMs === 'number' &&
          b.windowMs > 0
      )
      .slice(0, 4);

    if (sanitizedBuckets.length === 0) {
      return new Response(JSON.stringify({ error: 'Empty buckets' }), { status: 400 });
    }

    const nowMs = Date.now();
    const decision = evaluateRateLimitWindow(this.store, sanitizedBuckets, nowMs);

    const maxWindowMs = Math.max(...sanitizedBuckets.map((b) => b.windowMs));
    const currentAlarm = await this.ctx.storage.getAlarm();
    if (!currentAlarm || currentAlarm <= nowMs) {
      await this.ctx.storage.setAlarm(nowMs + maxWindowMs + 5_000);
    }

    return new Response(JSON.stringify(decision), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }

  async alarm(): Promise<void> {
    this.ctx.storage.sql.exec('DELETE FROM rate_limits WHERE reset_at <= ?', Date.now());
  }
}
