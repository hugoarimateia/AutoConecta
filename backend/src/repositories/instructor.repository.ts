import { DbClient, DbRow, execute, query } from '../config/database';

export interface SearchInstructorsFilter {
  q?: string;
  municipio?: string;
  uf?: string;
  precoMax?: number;
  notaMin?: number;
  cambio?: 'MANUAL' | 'AUTOMATICO';
  diaSemana?: number;
  ordenar?: 'preco_asc' | 'preco_desc' | 'nota_desc';
}

export async function searchApprovedInstructors(
  filters: SearchInstructorsFilter
): Promise<DbRow[]> {
  const where: string[] = [
    "u.status_conta = 'ATIVO'",
    "i.status_validacao = 'APROVADO'",
    'i.aceita_solicitacoes = TRUE',
    'i.autorizacao_validade IS NOT NULL',
    "i.autorizacao_validade >= (NOW() AT TIME ZONE 'America/Fortaleza')::date",
  ];
  const params: unknown[] = [];

  if (filters.q) {
    params.push(`%${filters.q}%`);
    const p = `$${params.length}`;
    where.push(`(u.nome ILIKE ${p} OR u.municipio ILIKE ${p} OR i.regiao_atuacao ILIKE ${p} OR i.bio ILIKE ${p})`);
  }
  if (filters.municipio) {
    params.push(`%${filters.municipio}%`);
    where.push(`u.municipio ILIKE $${params.length}`);
  }
  if (filters.uf) {
    params.push(filters.uf.toUpperCase());
    where.push(`u.uf = $${params.length}`);
  }
  if (filters.precoMax !== undefined && !Number.isNaN(filters.precoMax)) {
    params.push(filters.precoMax);
    where.push(`i.preco_hora <= $${params.length}`);
  }
  if (filters.notaMin !== undefined && !Number.isNaN(filters.notaMin)) {
    params.push(filters.notaMin);
    where.push(`i.nota_media >= $${params.length}`);
  }
  if (filters.cambio) {
    params.push(filters.cambio);
    where.push(
      `EXISTS (SELECT 1 FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = TRUE AND v.cambio = $${params.length})`
    );
  }
  if (filters.diaSemana !== undefined && !Number.isNaN(filters.diaSemana)) {
    params.push(filters.diaSemana);
    where.push(
      `EXISTS (SELECT 1 FROM disponibilidades d WHERE d.instrutor_id = i.id AND d.ativo = TRUE AND d.dia_semana = $${params.length})`
    );
  }

  let orderBy = 'i.nota_media DESC, i.total_avaliacoes DESC, i.preco_hora ASC';
  if (filters.ordenar === 'preco_asc') {
    orderBy = 'i.preco_hora ASC, i.nota_media DESC';
  } else if (filters.ordenar === 'preco_desc') {
    orderBy = 'i.preco_hora DESC, i.nota_media DESC';
  }

  return query<DbRow>(
    `SELECT i.id, i.usuario_id, u.nome, u.municipio, u.uf, i.status_validacao,
            i.preco_hora, i.nota_media, i.total_avaliacoes, i.regiao_atuacao, i.bio,
            i.autorizacao_validade, i.atende_sem_veiculo, i.latitude, i.longitude,
            (SELECT STRING_AGG(DISTINCT v.cambio, ',' ORDER BY v.cambio)
               FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = TRUE) AS cambios,
            (SELECT STRING_AGG(v.modelo || ' (' || v.ano || ' • ' || v.cambio || ')', '; ')
               FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = TRUE) AS veiculos_resumo,
            (SELECT COUNT(*)::int FROM disponibilidades d WHERE d.instrutor_id = i.id AND d.ativo = TRUE) AS total_horarios
       FROM instrutores i
       INNER JOIN usuarios u ON u.id = i.usuario_id
      WHERE ${where.join(' AND ')}
      ORDER BY ${orderBy}`,
    params
  );
}

export async function findInstructorPublicById(instrutorId: number): Promise<DbRow | null> {
  const rows = await query<DbRow>(
    `SELECT i.id, i.usuario_id, u.nome, u.municipio, u.uf, i.status_validacao,
            i.preco_hora, i.nota_media, i.total_avaliacoes, i.regiao_atuacao, i.bio,
            i.autorizacao_validade, i.aceita_solicitacoes, i.atende_sem_veiculo,
            i.latitude, i.longitude
       FROM instrutores i
       INNER JOIN usuarios u ON u.id = i.usuario_id
      WHERE i.id = $1 AND u.status_conta = 'ATIVO'
      LIMIT 1`,
    [instrutorId]
  );
  return rows[0] ?? null;
}

export async function findInstructorInternalById(
  instrutorId: number,
  conn?: DbClient
): Promise<DbRow | null> {
  const sql = `
    SELECT i.*, u.nome, u.email, u.telefone, u.municipio, u.uf, u.status_conta
      FROM instrutores i
      INNER JOIN usuarios u ON u.id = i.usuario_id
     WHERE i.id = $1
     LIMIT 1
  `;
  const rows = conn ? await conn.query<DbRow>(sql, [instrutorId]) : await query<DbRow>(sql, [instrutorId]);
  return rows[0] ?? null;
}

export async function lockInstructorRow(
  conn: DbClient,
  instrutorId: number
): Promise<DbRow | null> {
  const rows = await conn.query<DbRow>(
    `SELECT i.*, u.status_conta
       FROM instrutores i
       INNER JOIN usuarios u ON u.id = i.usuario_id
      WHERE i.id = $1
      FOR UPDATE`,
    [instrutorId]
  );
  return rows[0] ?? null;
}

export async function updateInstructorProfile(
  instrutorId: number,
  data: Record<string, unknown>
): Promise<void> {
  const allowed = [
    'preco_hora',
    'regiao_atuacao',
    'bio',
    'autorizacao_numero',
    'autorizacao_validade',
    'aceita_solicitacoes',
    'atende_sem_veiculo',
    'latitude',
    'longitude',
  ];
  const sets: string[] = [];
  const params: unknown[] = [];

  for (const key of allowed) {
    if (data[key] !== undefined) {
      const val =
        key === 'aceita_solicitacoes' || key === 'atende_sem_veiculo'
          ? Boolean(data[key])
          : data[key];
      params.push(val);
      sets.push(`${key} = $${params.length}`);
    }
  }
  if (sets.length === 0) return;
  params.push(instrutorId);
  await execute(`UPDATE instrutores SET ${sets.join(', ')} WHERE id = $${params.length}`, params);
}

export async function listInstructorsForAdmin(status?: string): Promise<DbRow[]> {
  const where = status ? 'WHERE i.status_validacao = $1' : '';
  const params = status ? [status] : [];
  return query<DbRow>(
    `SELECT i.id, i.usuario_id, u.nome, u.email, u.telefone, u.municipio, u.uf,
            i.status_validacao, i.preco_hora, i.nota_media, i.total_avaliacoes,
            i.regiao_atuacao, i.autorizacao_numero, i.autorizacao_validade,
            i.justificativa_validacao, i.validado_em, i.criado_em,
            (SELECT COUNT(*)::int FROM documentos_instrutor d WHERE d.instrutor_id = i.id) AS total_documentos,
            (SELECT COUNT(*)::int FROM veiculos v WHERE v.instrutor_id = i.id AND v.ativo = TRUE) AS total_veiculos
       FROM instrutores i
       INNER JOIN usuarios u ON u.id = i.usuario_id
       ${where}
      ORDER BY CASE i.status_validacao
        WHEN 'PENDENTE' THEN 1
        WHEN 'CORRECAO_SOLICITADA' THEN 2
        WHEN 'APROVADO' THEN 3
        WHEN 'RECUSADO' THEN 4
        ELSE 5
      END, i.criado_em DESC`,
    params
  );
}

export async function updateInstructorValidation(
  conn: DbClient,
  instrutorId: number,
  statusValidacao: string,
  justificativa: string,
  adminUserId: number
): Promise<void> {
  await conn.execute(
    `UPDATE instrutores
        SET status_validacao = $1,
            justificativa_validacao = $2,
            validado_por = $3,
            validado_em = NOW()
      WHERE id = $4`,
    [statusValidacao, justificativa, adminUserId, instrutorId]
  );
}
