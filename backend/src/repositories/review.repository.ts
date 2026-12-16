import { DbClient, DbRow, query } from '../config/database';

export async function findReviewByBookingId(
  agendamentoId: number,
  conn?: DbClient
): Promise<DbRow | null> {
  const sql = 'SELECT * FROM avaliacoes WHERE agendamento_id = $1 LIMIT 1';
  const rows = conn
    ? await conn.query<DbRow>(sql, [agendamentoId])
    : await query<DbRow>(sql, [agendamentoId]);
  return rows[0] ?? null;
}

export async function insertReview(
  conn: DbClient,
  data: {
    agendamentoId: number;
    candidatoId: number;
    instrutorId: number;
    nota: number;
    comentario: string;
  }
): Promise<number> {
  const res = await conn.execute(
    `INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comentario)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [data.agendamentoId, data.candidatoId, data.instrutorId, data.nota, data.comentario]
  );
  return res.insertId;
}

export async function recalculateInstructorRating(
  conn: DbClient,
  instrutorId: number
): Promise<void> {
  await conn.execute(
    `UPDATE instrutores
        SET nota_media = COALESCE((SELECT ROUND(AVG(nota), 2) FROM avaliacoes WHERE instrutor_id = $1), 0.00),
            total_avaliacoes = (SELECT COUNT(*)::int FROM avaliacoes WHERE instrutor_id = $2)
      WHERE id = $3`,
    [instrutorId, instrutorId, instrutorId]
  );
}

export async function listReviewsByInstructor(instrutorId: number): Promise<DbRow[]> {
  return query<DbRow>(
    `SELECT av.id, av.agendamento_id, av.nota, av.comentario, av.criado_em,
            u.nome AS candidato_nome, a.tipo_servico
       FROM avaliacoes av
       INNER JOIN candidatos c ON c.id = av.candidato_id
       INNER JOIN usuarios u ON u.id = c.usuario_id
       INNER JOIN agendamentos a ON a.id = av.agendamento_id
      WHERE av.instrutor_id = $1
      ORDER BY av.criado_em DESC`,
    [instrutorId]
  );
}

export async function listReviewsByCandidate(candidatoId: number): Promise<DbRow[]> {
  return query<DbRow>(
    `SELECT av.id, av.agendamento_id, av.nota, av.comentario, av.criado_em,
            u.nome AS instrutor_nome, a.tipo_servico, a.data_hora
       FROM avaliacoes av
       INNER JOIN instrutores i ON i.id = av.instrutor_id
       INNER JOIN usuarios u ON u.id = i.usuario_id
       INNER JOIN agendamentos a ON a.id = av.agendamento_id
      WHERE av.candidato_id = $1
      ORDER BY av.criado_em DESC`,
    [candidatoId]
  );
}
