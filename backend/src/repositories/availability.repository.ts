import { DbRow, execute, query } from '../config/database';

export async function listAvailabilitiesByInstructor(instrutorId: number): Promise<DbRow[]> {
  return query<DbRow>(
    `SELECT id, instrutor_id, dia_semana,
            TO_CHAR(hora_inicio, 'HH24:MI') AS hora_inicio,
            TO_CHAR(hora_fim, 'HH24:MI') AS hora_fim,
            regiao_atendimento, ativo
       FROM disponibilidades
      WHERE instrutor_id = $1
      ORDER BY dia_semana ASC, hora_inicio ASC`,
    [instrutorId]
  );
}

export async function findAvailabilityById(id: number): Promise<DbRow | null> {
  const rows = await query<DbRow>(
    `SELECT id, instrutor_id, dia_semana,
            TO_CHAR(hora_inicio, 'HH24:MI') AS hora_inicio,
            TO_CHAR(hora_fim, 'HH24:MI') AS hora_fim,
            regiao_atendimento, ativo
       FROM disponibilidades
      WHERE id = $1
      LIMIT 1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function createAvailability(
  instrutorId: number,
  data: { dia_semana: number; hora_inicio: string; hora_fim: string; regiao_atendimento?: string }
): Promise<number> {
  const res = await execute(
    `INSERT INTO disponibilidades (instrutor_id, dia_semana, hora_inicio, hora_fim, regiao_atendimento, ativo)
     VALUES ($1, $2, $3, $4, $5, TRUE)
     RETURNING id`,
    [
      instrutorId,
      data.dia_semana,
      data.hora_inicio,
      data.hora_fim,
      data.regiao_atendimento || null,
    ]
  );
  return res.insertId;
}

export async function updateAvailability(
  id: number,
  fields: Record<string, unknown>
): Promise<void> {
  const allowed = ['dia_semana', 'hora_inicio', 'hora_fim', 'regiao_atendimento', 'ativo'];
  const sets: string[] = [];
  const params: unknown[] = [];

  for (const key of allowed) {
    if (fields[key] !== undefined) {
      const value = key === 'ativo' ? Boolean(fields[key]) : fields[key];
      params.push(value);
      sets.push(`${key} = $${params.length}`);
    }
  }
  if (sets.length === 0) return;
  params.push(id);
  await execute(`UPDATE disponibilidades SET ${sets.join(', ')} WHERE id = $${params.length}`, params);
}

export async function deleteAvailability(id: number): Promise<void> {
  await execute('DELETE FROM disponibilidades WHERE id = $1', [id]);
}

export async function findFutureConfirmedBookingsByInstructorDay(
  instrutorId: number,
  diaSemana: number
): Promise<DbRow[]> {
  return query<DbRow>(
    `SELECT id, data_hora, data_hora_fim,
            TO_CHAR(data_hora AT TIME ZONE 'America/Fortaleza', 'HH24:MI') AS inicio_hhmm,
            TO_CHAR(data_hora_fim AT TIME ZONE 'America/Fortaleza', 'HH24:MI') AS fim_hhmm
       FROM agendamentos
      WHERE instrutor_id = $1
        AND status IN ('CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')
        AND data_hora >= NOW()
        AND EXTRACT(DOW FROM (data_hora AT TIME ZONE 'America/Fortaleza'))::int = $2`,
    [instrutorId, diaSemana]
  );
}
