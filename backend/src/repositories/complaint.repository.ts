import { DbClient, DbRow, query } from '../config/database';

const BASE_COMPLAINT_SELECT = `
  SELECT d.*,
         ua.nome AS autor_nome, ua.perfil AS autor_perfil,
         ud.nome AS denunciado_nome, ud.perfil AS denunciado_perfil,
         uadm.nome AS analisado_por_nome,
         a.data_hora AS agendamento_data_hora, a.status AS agendamento_status
    FROM denuncias d
    INNER JOIN usuarios ua ON ua.id = d.autor_id
    LEFT JOIN usuarios ud ON ud.id = d.denunciado_id
    LEFT JOIN usuarios uadm ON uadm.id = d.analisado_por
    LEFT JOIN agendamentos a ON a.id = d.agendamento_id
`;

export async function listComplaints(filters: {
  autorId?: number;
  status?: string;
}): Promise<DbRow[]> {
  const where: string[] = [];
  const params: unknown[] = [];

  if (filters.autorId) {
    params.push(filters.autorId);
    where.push(`d.autor_id = $${params.length}`);
  }
  if (filters.status) {
    params.push(filters.status);
    where.push(`d.status = $${params.length}`);
  }

  const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  return query<DbRow>(
    `${BASE_COMPLAINT_SELECT}
     ${whereClause}
     ORDER BY CASE d.status
       WHEN 'ABERTA' THEN 1
       WHEN 'EM_ANALISE' THEN 2
       WHEN 'RESOLVIDA' THEN 3
       WHEN 'ARQUIVADA' THEN 4
       ELSE 5
     END, d.criado_em DESC`,
    params
  );
}

export async function findComplaintById(
  id: number,
  conn?: DbClient
): Promise<DbRow | null> {
  const sql = `${BASE_COMPLAINT_SELECT} WHERE d.id = $1 LIMIT 1`;
  const rows = conn ? await conn.query<DbRow>(sql, [id]) : await query<DbRow>(sql, [id]);
  return rows[0] ?? null;
}

export async function insertComplaint(
  conn: DbClient,
  data: {
    agendamentoId: number | null;
    autorId: number;
    denunciadoId: number | null;
    motivo: string;
    descricao: string;
  }
): Promise<number> {
  const res = await conn.execute(
    `INSERT INTO denuncias (agendamento_id, autor_id, denunciado_id, motivo, descricao, status)
     VALUES ($1, $2, $3, $4, $5, 'ABERTA')
     RETURNING id`,
    [data.agendamentoId, data.autorId, data.denunciadoId, data.motivo, data.descricao]
  );
  return res.insertId;
}

export async function updateComplaintAdmin(
  conn: DbClient,
  id: number,
  status: string,
  justificativa: string,
  adminUserId: number
): Promise<void> {
  await conn.execute(
    `UPDATE denuncias
        SET status = $1, justificativa_admin = $2, analisado_por = $3, analisado_em = NOW()
      WHERE id = $4`,
    [status, justificativa, adminUserId, id]
  );
}
