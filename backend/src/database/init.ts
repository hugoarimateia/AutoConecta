import fs from 'node:fs';
import path from 'node:path';
import { Client } from 'pg';
import { env } from '../config/env';
import { assertSafeDatabaseTarget } from './db-guard';

export async function initDatabase(): Promise<void> {
  if (!env.DATABASE_URL) {
    throw new Error('DATABASE_URL não configurada para inicializar o PostgreSQL.');
  }
  assertSafeDatabaseTarget('db:init', env.DATABASE_URL);

  const migrationsDir = path.resolve(__dirname, '../../../supabase/migrations');
  if (!fs.existsSync(migrationsDir)) {
    throw new Error(`Diretório de migrations não encontrado: ${migrationsDir}`);
  }

  const migrationFiles = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  const client = new Client({ connectionString: env.DATABASE_URL });
  await client.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS public._local_migrations (
        filename TEXT PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    const appliedRes = await client.query<{ filename: string }>(
      'SELECT filename FROM public._local_migrations'
    );
    const applied = new Set(appliedRes.rows.map((r) => r.filename));

    for (const file of migrationFiles) {
      if (applied.has(file)) {
        continue;
      }
      const fullPath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(fullPath, 'utf-8');
      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query(
          'INSERT INTO public._local_migrations (filename) VALUES ($1)',
          [file]
        );
        await client.query('COMMIT');
        console.log(`[DB:INIT] Migration aplicada: ${file}`);
      } catch (err) {
        await client.query('ROLLBACK').catch(() => {});
        throw err;
      }
    }

    const tablesRes = await client.query<{ tablename: string }>(
      `SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename NOT LIKE '\\_%' ORDER BY tablename`
    );
    console.log(
      `[DB:INIT] PostgreSQL inicializado com sucesso. Tabelas (${tablesRes.rows.length}):`,
      tablesRes.rows.map((t) => t.tablename).join(', ')
    );
  } finally {
    await client.end();
  }
}

if (require.main === module) {
  initDatabase()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[DB:INIT] Erro ao inicializar banco PostgreSQL:', err.message);
      process.exit(1);
    });
}
