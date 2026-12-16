import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import { Client as PgClient } from 'pg';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const TABLES_ORDER = [
  'usuarios',
  'candidatos',
  'instrutores',
  'documentos_instrutor',
  'veiculos',
  'disponibilidades',
  'agendamentos',
  'historico_agendamentos',
  'pagamentos',
  'registros_aula',
  'avaliacoes',
  'mensagens',
  'denuncias',
  'auditoria',
];

function requireEnv(name) {
  const val = process.env[name];
  if (!val) {
    throw new Error(`Variável obrigatória ausente para ETL: ${name}`);
  }
  return val;
}

async function runEtl() {
  const targetUrl = requireEnv('TARGET_DATABASE_URL');
  const mysqlConn = await mysql.createConnection({
    host: process.env.SOURCE_DB_HOST || '127.0.0.1',
    port: Number(process.env.SOURCE_DB_PORT || 3306),
    user: process.env.SOURCE_DB_USER || 'root',
    password: process.env.SOURCE_DB_PASSWORD || '',
    database: process.env.SOURCE_DB_NAME || 'autoconecta',
    timezone: '-03:00',
    dateStrings: true,
  });

  const pgClient = new PgClient({ connectionString: targetUrl });
  await pgClient.connect();

  try {
    console.log('[ETL] Conectado à origem MariaDB e destino PostgreSQL.');
    await pgClient.query('BEGIN');

    for (const table of TABLES_ORDER) {
      const [rows] = await mysqlConn.query(`SELECT * FROM \`${table}\` ORDER BY id ASC`);
      if (!Array.isArray(rows) || rows.length === 0) {
        console.log(`[ETL] ${table}: 0 registros na origem.`);
        continue;
      }

      const columns = Object.keys(rows[0]);
      const placeholders = columns.map((_, idx) => `$${idx + 1}`).join(', ');
      const colList = columns.map((c) => `"${c}"`).join(', ');
      const sql = `INSERT INTO "${table}" (${colList}) VALUES (${placeholders}) ON CONFLICT (id) DO NOTHING`;

      let inserted = 0;
      for (const row of rows) {
        const values = columns.map((col) => {
          const v = row[col];
          if (
            v !== null &&
            (col === 'ativo' ||
              col === 'aceita_solicitacoes' ||
              col === 'atende_sem_veiculo' ||
              col === 'demonstrativo')
          ) {
            return Boolean(v);
          }
          if (col === 'caminho_privado' && typeof v === 'string') {
            return v.replace(/\\/g, '/').replace(/^.*\/storage\//, '');
          }
          return v;
        });
        const res = await pgClient.query(sql, values);
        inserted += res.rowCount ?? 0;
      }

      await pgClient.query(
        `SELECT setval(pg_get_serial_sequence($1, 'id'), COALESCE((SELECT MAX(id) FROM "${table}"), 1), TRUE)`,
        [table]
      );
      console.log(`[ETL] ${table}: origem=${rows.length}, novos_inseridos=${inserted}`);
    }

    // Validação de integridade financeira, contagem e médias antes do COMMIT
    for (const table of TABLES_ORDER) {
      const [srcCountRows] = await mysqlConn.query(`SELECT COUNT(*) AS total FROM \`${table}\``);
      const dstCountRes = await pgClient.query(`SELECT COUNT(*)::int AS total FROM "${table}"`);
      const srcCount = Number(srcCountRows[0].total);
      const dstCount = Number(dstCountRes.rows[0].total);
      if (dstCount < srcCount) {
        throw new Error(`Divergência de contagem em ${table}: origem=${srcCount}, destino=${dstCount}`);
      }
    }

    const [srcFin] = await mysqlConn.query(
      `SELECT COALESCE(SUM(valor_total), 0) AS soma FROM pagamentos WHERE status = 'CONFIRMADO'`
    );
    const dstFin = await pgClient.query(
      `SELECT COALESCE(SUM(valor_total), 0) AS soma FROM pagamentos WHERE status = 'CONFIRMADO'`
    );
    if (Number(srcFin[0].soma).toFixed(2) !== Number(dstFin.rows[0].soma).toFixed(2)) {
      throw new Error('Divergência nos totais financeiros confirmados após ETL.');
    }

    const [srcAvg] = await mysqlConn.query(`SELECT COALESCE(ROUND(AVG(nota), 2), 0) AS media FROM avaliacoes`);
    const dstAvg = await pgClient.query(`SELECT COALESCE(ROUND(AVG(nota), 2), 0) AS media FROM avaliacoes`);
    if (Number(srcAvg[0].media).toFixed(2) !== Number(dstAvg.rows[0].media).toFixed(2)) {
      throw new Error('Divergência na média global de avaliações após ETL.');
    }

    await pgClient.query('COMMIT');
    console.log('[ETL] Migração concluída e validada com sucesso (totais e integridade verificados).');
  } catch (err) {
    await pgClient.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    await mysqlConn.end();
    await pgClient.end();
  }
}

runEtl().catch((err) => {
  console.error('[ETL] Falha controlada na migração:', err.message);
  process.exit(1);
});
