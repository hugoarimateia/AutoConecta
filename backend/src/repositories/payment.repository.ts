import { DbClient, DbRow, query } from '../config/database';

const BASE_PAYMENT_SELECT = `
  SELECT p.*,
         a.data_hora AS agendamento_data_hora, a.status AS agendamento_status,
         a.tipo_servico, a.duracao_minutos, a.candidato_id, a.instrutor_id,
         uc.nome AS candidato_nome, ui.nome AS instrutor_nome
    FROM pagamentos p
    INNER JOIN agendamentos a ON a.id = p.agendamento_id
    INNER JOIN candidatos c ON c.id = a.candidato_id
    INNER JOIN usuarios uc ON uc.id = c.usuario_id
    INNER JOIN instrutores i ON i.id = a.instrutor_id
    INNER JOIN usuarios ui ON ui.id = i.usuario_id
`;

export async function listPayments(filters: {
  candidatoId?: number;
  instrutorId?: number;
  status?: string;
}): Promise<DbRow[]> {
  const where: string[] = [];
  const params: unknown[] = [];

  if (filters.candidatoId) {
    params.push(filters.candidatoId);
    where.push(`a.candidato_id = $${params.length}`);
  }
  if (filters.instrutorId) {
    params.push(filters.instrutorId);
    where.push(`a.instrutor_id = $${params.length}`);
  }
  if (filters.status) {
    params.push(filters.status);
    where.push(`p.status = $${params.length}`);
  }

  const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  return query<DbRow>(
    `${BASE_PAYMENT_SELECT}
     ${whereClause}
     ORDER BY p.criado_em DESC`,
    params
  );
}

export async function findPaymentById(
  id: number,
  conn?: DbClient
): Promise<DbRow | null> {
  const sql = `${BASE_PAYMENT_SELECT} WHERE p.id = $1 LIMIT 1`;
  const rows = conn ? await conn.query<DbRow>(sql, [id]) : await query<DbRow>(sql, [id]);
  return rows[0] ?? null;
}

export async function findPaymentByBookingId(
  agendamentoId: number,
  conn?: DbClient
): Promise<DbRow | null> {
  const sql = 'SELECT * FROM pagamentos WHERE agendamento_id = $1 LIMIT 1';
  const rows = conn
    ? await conn.query<DbRow>(sql, [agendamentoId])
    : await query<DbRow>(sql, [agendamentoId]);
  return rows[0] ?? null;
}

export async function insertPayment(
  conn: DbClient,
  data: {
    agendamentoId: number;
    valorTotal: string;
    taxaPlataforma: string;
    valorLiquido: string;
    percentualTaxa: string;
    meioPagamento: string;
    provedor: string;
    transacaoExternaId: string;
  }
): Promise<number> {
  const res = await conn.execute(
    `INSERT INTO pagamentos
       (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
        meio_pagamento, status, provedor, transacao_externa_id, demonstrativo)
     VALUES ($1, $2, $3, $4, $5, $6, 'AGUARDANDO_CONFIRMACAO', $7, $8, TRUE)
     RETURNING id`,
    [
      data.agendamentoId,
      data.valorTotal,
      data.taxaPlataforma,
      data.valorLiquido,
      data.percentualTaxa,
      data.meioPagamento,
      data.provedor,
      data.transacaoExternaId,
    ]
  );
  return res.insertId;
}

export async function getInstructorFinancialSummary(instrutorId: number): Promise<DbRow> {
  const rows = await query<DbRow>(
    `SELECT
        COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN p.valor_total ELSE 0 END), 0.00) AS receita_bruta,
        COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN p.taxa_plataforma ELSE 0 END), 0.00) AS total_taxas,
        COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN p.valor_liquido ELSE 0 END), 0.00) AS valor_liquido,
        COALESCE(SUM(CASE WHEN p.status = 'AGUARDANDO_CONFIRMACAO' THEN p.valor_total ELSE 0 END), 0.00) AS total_pendente,
        COALESCE(SUM(CASE WHEN p.status = 'CONFIRMADO' THEN 1 ELSE 0 END), 0)::int AS qtd_confirmados,
        COALESCE(SUM(CASE WHEN p.status = 'AGUARDANDO_CONFIRMACAO' THEN 1 ELSE 0 END), 0)::int AS qtd_pendentes,
        COALESCE(SUM(CASE WHEN p.status = 'RECUSADO' THEN 1 ELSE 0 END), 0)::int AS qtd_recusados
       FROM pagamentos p
       INNER JOIN agendamentos a ON a.id = p.agendamento_id
      WHERE a.instrutor_id = $1`,
    [instrutorId]
  );
  return rows[0];
}
