import { DbClient, DbRow, query } from '../config/database';

const BASE_BOOKING_SELECT = `
  SELECT a.*,
         uc.id AS candidato_usuario_id, uc.nome AS candidato_nome, uc.telefone AS candidato_telefone,
         uc.municipio AS candidato_municipio, uc.uf AS candidato_uf,
         ui.id AS instrutor_usuario_id, ui.nome AS instrutor_nome, ui.telefone AS instrutor_telefone,
         ui.municipio AS instrutor_municipio, ui.uf AS instrutor_uf,
         i.preco_hora AS instrutor_preco_hora, i.nota_media AS instrutor_nota_media,
         v.modelo AS veiculo_modelo, v.placa AS veiculo_placa, v.cambio AS veiculo_cambio,
         p.id AS pagamento_id, p.status AS pagamento_status, p.meio_pagamento,
         p.valor_total AS pagamento_valor_total, p.taxa_plataforma, p.valor_liquido,
         p.transacao_externa_id,
         r.id AS registro_aula_id, r.hora_inicio_real, r.hora_fim_real, r.exercicios, r.pontos_melhoria,
         av.id AS avaliacao_id, av.nota AS avaliacao_nota, av.comentario AS avaliacao_comentario
    FROM agendamentos a
    INNER JOIN candidatos c ON c.id = a.candidato_id
    INNER JOIN usuarios uc ON uc.id = c.usuario_id
    INNER JOIN instrutores i ON i.id = a.instrutor_id
    INNER JOIN usuarios ui ON ui.id = i.usuario_id
    LEFT JOIN veiculos v ON v.id = a.veiculo_id
    LEFT JOIN pagamentos p ON p.agendamento_id = a.id
    LEFT JOIN registros_aula r ON r.agendamento_id = a.id
    LEFT JOIN avaliacoes av ON av.agendamento_id = a.id
`;

export async function listBookings(filters: {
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
    where.push(`a.status = $${params.length}`);
  }

  const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  return query<DbRow>(
    `${BASE_BOOKING_SELECT}
     ${whereClause}
     ORDER BY a.data_hora DESC`,
    params
  );
}

export async function findBookingById(
  id: number,
  conn?: DbClient
): Promise<DbRow | null> {
  const sql = `${BASE_BOOKING_SELECT} WHERE a.id = $1 LIMIT 1`;
  const rows = conn ? await conn.query<DbRow>(sql, [id]) : await query<DbRow>(sql, [id]);
  return rows[0] ?? null;
}

export async function findBookingHistory(agendamentoId: number): Promise<DbRow[]> {
  return query<DbRow>(
    `SELECT h.id, h.status_anterior, h.status_novo, h.data_hora_anterior,
            h.data_hora_nova, h.observacao, h.criado_em,
            COALESCE(u.nome, 'Sistema') AS usuario_nome
       FROM historico_agendamentos h
       LEFT JOIN usuarios u ON u.id = h.usuario_id
      WHERE h.agendamento_id = $1
      ORDER BY h.criado_em ASC, h.id ASC`,
    [agendamentoId]
  );
}

/**
 * RN02 — Verifica conflito de sobreposição de horários confirmados (início A < fim B AND fim A > início B).
 */
export async function findConfirmedOverlaps(
  conn: DbClient,
  instrutorId: number,
  inicio: string,
  fim: string,
  excludeBookingId?: number
): Promise<DbRow[]> {
  const params: unknown[] = [instrutorId, fim, inicio];
  let excludeSql = '';
  if (excludeBookingId) {
    params.push(excludeBookingId);
    excludeSql = `AND id <> $${params.length}`;
  }

  return conn.query<DbRow>(
    `SELECT id, data_hora, data_hora_fim, status
       FROM agendamentos
      WHERE instrutor_id = $1
        AND status IN ('CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')
        AND data_hora < $2
        AND data_hora_fim > $3
        ${excludeSql}
      FOR UPDATE`,
    params
  );
}

/**
 * Prevenção de solicitações duplicadas idênticas pelo mesmo candidato/instrutor/horário.
 */
export async function findDuplicatePendingRequest(
  conn: DbClient,
  candidatoId: number,
  instrutorId: number,
  inicio: string,
  fim: string
): Promise<DbRow[]> {
  return conn.query<DbRow>(
    `SELECT id, status
       FROM agendamentos
      WHERE candidato_id = $1
        AND instrutor_id = $2
        AND status IN ('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')
        AND data_hora < $3
        AND data_hora_fim > $4`,
    [candidatoId, instrutorId, fim, inicio]
  );
}

export async function findOccupiedSlotsForDate(
  instrutorId: number,
  dateStr: string
): Promise<DbRow[]> {
  return query<DbRow>(
    `SELECT id, data_hora, data_hora_fim, status
       FROM agendamentos
      WHERE instrutor_id = $1
        AND (data_hora AT TIME ZONE 'America/Fortaleza')::date = $2::date
        AND status IN ('CONFIRMADO', 'REAGENDAMENTO_PROPOSTO')`,
    [instrutorId, dateStr]
  );
}

export async function insertBooking(
  conn: DbClient,
  data: {
    candidatoId: number;
    instrutorId: number;
    veiculoId: number | null;
    dataHora: string;
    dataHoraFim: string;
    duracaoMinutos: number;
    tipoServico: string;
    pontoEncontro: string;
    precoContratado: string;
  }
): Promise<number> {
  const res = await conn.execute(
    `INSERT INTO agendamentos
       (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
        tipo_servico, ponto_encontro, preco_contratado, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'SOLICITADO')
     RETURNING id`,
    [
      data.candidatoId,
      data.instrutorId,
      data.veiculoId,
      data.dataHora,
      data.dataHoraFim,
      data.duracaoMinutos,
      data.tipoServico,
      data.pontoEncontro,
      data.precoContratado,
    ]
  );
  return res.insertId;
}

export async function insertBookingHistory(
  conn: DbClient,
  data: {
    agendamentoId: number;
    usuarioId: number | null;
    statusAnterior: string | null;
    statusNovo: string;
    dataHoraAnterior?: string | null;
    dataHoraNova?: string | null;
    observacao?: string | null;
  }
): Promise<void> {
  await conn.execute(
    `INSERT INTO historico_agendamentos
       (agendamento_id, usuario_id, status_anterior, status_novo, data_hora_anterior, data_hora_nova, observacao)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [
      data.agendamentoId,
      data.usuarioId,
      data.statusAnterior,
      data.statusNovo,
      data.dataHoraAnterior ?? null,
      data.dataHoraNova ?? null,
      data.observacao ?? null,
    ]
  );
}
