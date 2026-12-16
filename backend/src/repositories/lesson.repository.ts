import { DbClient, DbRow, query } from '../config/database';

export async function findLessonLogByBookingId(
  agendamentoId: number,
  conn?: DbClient
): Promise<DbRow | null> {
  const sql = 'SELECT * FROM registros_aula WHERE agendamento_id = $1 LIMIT 1';
  const rows = conn
    ? await conn.query<DbRow>(sql, [agendamentoId])
    : await query<DbRow>(sql, [agendamentoId]);
  return rows[0] ?? null;
}

export async function insertLessonLogStart(
  conn: DbClient,
  agendamentoId: number,
  horaInicioReal: string
): Promise<number> {
  const res = await conn.execute(
    `INSERT INTO registros_aula (agendamento_id, hora_inicio_real)
     VALUES ($1, $2)
     RETURNING id`,
    [agendamentoId, horaInicioReal]
  );
  return res.insertId;
}

export async function completeLessonLog(
  conn: DbClient,
  data: {
    agendamentoId: number;
    horaInicioReal: string;
    horaFimReal: string;
    exercicios: string;
    pontosMelhoria: string;
    observacoes: string | null;
  }
): Promise<void> {
  const existing = await findLessonLogByBookingId(data.agendamentoId, conn);
  if (existing) {
    await conn.execute(
      `UPDATE registros_aula
          SET hora_inicio_real = $1,
              hora_fim_real = $2,
              exercicios = $3,
              pontos_melhoria = $4,
              observacoes = $5,
              concluido_em = NOW()
        WHERE agendamento_id = $6`,
      [
        data.horaInicioReal,
        data.horaFimReal,
        data.exercicios,
        data.pontosMelhoria,
        data.observacoes,
        data.agendamentoId,
      ]
    );
  } else {
    await conn.execute(
      `INSERT INTO registros_aula
         (agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, observacoes, concluido_em)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
      [
        data.agendamentoId,
        data.horaInicioReal,
        data.horaFimReal,
        data.exercicios,
        data.pontosMelhoria,
        data.observacoes,
      ]
    );
  }
}

export async function listLessonLogs(filters: {
  candidatoId?: number;
  instrutorId?: number;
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

  const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  return query<DbRow>(
    `SELECT r.*,
            a.data_hora, a.duracao_minutos, a.tipo_servico, a.ponto_encontro, a.status AS agendamento_status,
            a.candidato_id, a.instrutor_id,
            uc.nome AS candidato_nome, ui.nome AS instrutor_nome,
            av.id AS avaliacao_id, av.nota AS avaliacao_nota
       FROM registros_aula r
       INNER JOIN agendamentos a ON a.id = r.agendamento_id
       INNER JOIN candidatos c ON c.id = a.candidato_id
       INNER JOIN usuarios uc ON uc.id = c.usuario_id
       INNER JOIN instrutores i ON i.id = a.instrutor_id
       INNER JOIN usuarios ui ON ui.id = i.usuario_id
       LEFT JOIN avaliacoes av ON av.agendamento_id = a.id
       ${whereClause}
      ORDER BY r.hora_inicio_real DESC`,
    params
  );
}
