import { DbRow, execute, query } from '../config/database';

export async function listMessagesByBooking(agendamentoId: number): Promise<DbRow[]> {
  return query<DbRow>(
    `SELECT m.id, m.agendamento_id, m.remetente_id, u.nome AS remetente_nome,
            u.perfil AS remetente_perfil, m.conteudo, m.data_envio
       FROM mensagens m
       INNER JOIN usuarios u ON u.id = m.remetente_id
      WHERE m.agendamento_id = $1
      ORDER BY m.data_envio ASC, m.id ASC`,
    [agendamentoId]
  );
}

export async function insertMessage(
  agendamentoId: number,
  remetenteId: number,
  conteudo: string
): Promise<number> {
  const res = await execute(
    `INSERT INTO mensagens (agendamento_id, remetente_id, conteudo)
     VALUES ($1, $2, $3)
     RETURNING id`,
    [agendamentoId, remetenteId, conteudo]
  );
  return res.insertId;
}
