import { DbRow, execute, query } from '../config/database';

export async function listVehiclesByInstructor(instrutorId: number): Promise<DbRow[]> {
  return query<DbRow>(
    `SELECT id, instrutor_id, modelo, ano, placa, cambio, documento_info, ativo, criado_em
       FROM veiculos
      WHERE instrutor_id = $1
      ORDER BY ativo DESC, id DESC`,
    [instrutorId]
  );
}

export async function findVehicleById(id: number): Promise<DbRow | null> {
  const rows = await query<DbRow>(
    `SELECT id, instrutor_id, modelo, ano, placa, cambio, documento_info, ativo
       FROM veiculos WHERE id = $1 LIMIT 1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function createVehicle(
  instrutorId: number,
  data: { modelo: string; ano: number; placa: string; cambio: string; documento_info?: string }
): Promise<number> {
  const res = await execute(
    `INSERT INTO veiculos (instrutor_id, modelo, ano, placa, cambio, documento_info, ativo)
     VALUES ($1, $2, $3, $4, $5, $6, TRUE)
     RETURNING id`,
    [instrutorId, data.modelo, data.ano, data.placa, data.cambio, data.documento_info || null]
  );
  return res.insertId;
}

export async function updateVehicle(
  id: number,
  fields: Record<string, unknown>
): Promise<void> {
  const allowed = ['modelo', 'ano', 'placa', 'cambio', 'documento_info', 'ativo'];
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
  await execute(`UPDATE veiculos SET ${sets.join(', ')} WHERE id = $${params.length}`, params);
}

export async function countActiveBookingsForVehicle(vehicleId: number): Promise<number> {
  const rows = await query<DbRow>(
    `SELECT COUNT(*)::int AS total
       FROM agendamentos
      WHERE veiculo_id = $1
        AND status IN ('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')`,
    [vehicleId]
  );
  return Number(rows[0]?.total || 0);
}

export async function deleteVehicle(id: number): Promise<void> {
  await execute('DELETE FROM veiculos WHERE id = $1', [id]);
}
