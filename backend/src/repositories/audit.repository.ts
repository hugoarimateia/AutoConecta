import { DbClient, DbRow, execute, query } from '../config/database';

export interface CreateAuditInput {
  responsavelId: number | null;
  entidade: string;
  entidadeId: string | number;
  acao: string;
  detalhes?: string | null;
  ipOrigem?: string | null;
}

export async function insertAudit(input: CreateAuditInput, conn?: DbClient): Promise<void> {
  const sql = `
    INSERT INTO auditoria (responsavel_id, entidade, entidade_id, acao, detalhes, ip_origem)
    VALUES ($1, $2, $3, $4, $5, $6)
  `;
  const params = [
    input.responsavelId,
    input.entidade,
    String(input.entidadeId),
    input.acao,
    input.detalhes ?? null,
    input.ipOrigem ?? null,
  ];
  if (conn) {
    await conn.execute(sql, params);
  } else {
    await execute(sql, params);
  }
}

export async function listAuditLogs(filters: {
  entidade?: string;
  acao?: string;
  limit?: number;
}): Promise<DbRow[]> {
  const where: string[] = [];
  const params: unknown[] = [];

  if (filters.entidade) {
    params.push(filters.entidade);
    where.push(`a.entidade = $${params.length}`);
  }
  if (filters.acao) {
    params.push(`%${filters.acao}%`);
    where.push(`a.acao ILIKE $${params.length}`);
  }

  const limit = Math.min(Math.max(Number(filters.limit || 100), 1), 300);
  params.push(limit);
  const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';

  return query<DbRow>(
    `SELECT a.id, a.responsavel_id, COALESCE(u.nome, 'Sistema / Provedor local') AS responsavel_nome,
            u.perfil AS responsavel_perfil, a.entidade, a.entidade_id, a.acao, a.detalhes,
            a.ip_origem, a.data_hora
       FROM auditoria a
       LEFT JOIN usuarios u ON u.id = a.responsavel_id
       ${whereClause}
      ORDER BY a.data_hora DESC, a.id DESC
      LIMIT $${params.length}`,
    params
  );
}
