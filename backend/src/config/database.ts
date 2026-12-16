import { Client, Pool, PoolClient, types } from 'pg';
import { env } from './env';
import { getRequestRuntimeContext, getRuntimeEnv } from './runtime';

// Preserva IDs/contagens BIGINT como number, DATE civil como YYYY-MM-DD e TIMESTAMPTZ como ISO UTC
types.setTypeParser(20, (val: string) => Number(val));
types.setTypeParser(1082, (val: string) => val);
types.setTypeParser(1184, (val: string) => new Date(val).toISOString());

export type DbRow = Record<string, any>;

export interface DbExecuteResult {
  rowCount: number;
  insertId: number;
}

export interface DbClient {
  query<T extends DbRow = DbRow>(sql: string, params?: unknown[]): Promise<T[]>;
  execute(sql: string, params?: unknown[]): Promise<DbExecuteResult>;
}

let nodePool: Pool | null = null;
let nodePoolUrl = '';

function getActiveConnectionConfig(): {
  connectionString: string;
  isHyperdrive: boolean;
} {
  const runtimeEnv = getRuntimeEnv();
  if (runtimeEnv.HYPERDRIVE?.connectionString) {
    return {
      connectionString: runtimeEnv.HYPERDRIVE.connectionString,
      isHyperdrive: true,
    };
  }

  const databaseUrl = env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error(
      'Banco PostgreSQL não configurado: defina HYPERDRIVE binding (Workers) ou DATABASE_URL (Node).'
    );
  }
  return { connectionString: databaseUrl, isHyperdrive: false };
}

function getNodePool(connectionString: string): Pool {
  if (nodePool && nodePoolUrl === connectionString) {
    return nodePool;
  }
  if (nodePool) {
    void nodePool.end().catch(() => {});
  }
  nodePoolUrl = connectionString;
  nodePool = new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });
  return nodePool;
}

function wrapPgRunner(runner: Pick<PoolClient, 'query'>): DbClient {
  return {
    async query<T extends DbRow = DbRow>(sql: string, params: unknown[] = []): Promise<T[]> {
      const result = await runner.query<T>(sql, params);
      return result.rows;
    },
    async execute(sql: string, params: unknown[] = []): Promise<DbExecuteResult> {
      const result = await runner.query<DbRow>(sql, params);
      const firstRow = result.rows[0];
      const rawId = firstRow && 'id' in firstRow ? Number(firstRow.id) : 0;
      return {
        rowCount: result.rowCount ?? 0,
        insertId: Number.isFinite(rawId) ? rawId : 0,
      };
    },
  };
}

async function getRunnerForCurrentContext(): Promise<DbClient> {
  const ctx = getRequestRuntimeContext();
  const { connectionString, isHyperdrive } = getActiveConnectionConfig();

  if (isHyperdrive && ctx) {
    if (!ctx.pgClient) {
      const client = new Client({ connectionString });
      await client.connect();
      ctx.pgClient = client;
    }
    return wrapPgRunner(ctx.pgClient as Client);
  }

  const pool = getNodePool(connectionString);
  return wrapPgRunner(pool);
}

export async function releaseRequestDbClient(): Promise<void> {
  const ctx = getRequestRuntimeContext();
  if (ctx?.pgClient && 'end' in ctx.pgClient && typeof (ctx.pgClient as Client).end === 'function') {
    const client = ctx.pgClient as Client;
    ctx.pgClient = undefined;
    try {
      await client.end();
    } catch {
      // Ignora erro ao encerrar conexão no teardown da requisição
    }
  }
}

export async function query<T extends DbRow = DbRow>(
  sql: string,
  params: unknown[] = []
): Promise<T[]> {
  const runner = await getRunnerForCurrentContext();
  return runner.query<T>(sql, params);
}

export async function execute(
  sql: string,
  params: unknown[] = []
): Promise<DbExecuteResult> {
  const runner = await getRunnerForCurrentContext();
  return runner.execute(sql, params);
}

export async function withTransaction<T>(fn: (conn: DbClient) => Promise<T>): Promise<T> {
  const ctx = getRequestRuntimeContext();
  const { connectionString, isHyperdrive } = getActiveConnectionConfig();

  if (isHyperdrive) {
    // Reutiliza o cliente já aberto no contexto da requisição para evitar um segundo handshake TLS/TCP no Workers Free
    if (ctx && !ctx.inTransaction) {
      let client = ctx.pgClient as Client | undefined;
      if (!client) {
        client = new Client({ connectionString });
        await client.connect();
        ctx.pgClient = client;
      }
      ctx.inTransaction = true;
      try {
        await client.query('BEGIN');
        const result = await fn(wrapPgRunner(client));
        await client.query('COMMIT');
        return result;
      } catch (err) {
        await client.query('ROLLBACK').catch(async () => {
          ctx.pgClient = undefined;
          await client?.end().catch(() => {});
        });
        throw err;
      } finally {
        ctx.inTransaction = false;
      }
    }

    const client = new Client({ connectionString });
    await client.connect();
    try {
      await client.query('BEGIN');
      const result = await fn(wrapPgRunner(client));
      await client.query('COMMIT');
      return result;
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {});
      throw err;
    } finally {
      await client.end().catch(() => {});
    }
  }

  const pool = getNodePool(connectionString);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(wrapPgRunner(client));
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

export async function testDatabaseConnection(): Promise<boolean> {
  try {
    const rows = await query<{ ok: number }>('SELECT 1 AS ok');
    return rows.length === 1 && Number(rows[0].ok) === 1;
  } catch {
    return false;
  }
}
