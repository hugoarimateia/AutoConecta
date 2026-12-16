import { DbClient, DbRow, execute, query } from '../config/database';
import { PerfilUsuario } from '../config/constants';

export interface UserWithPasswordRow extends DbRow {
  id: number;
  nome: string;
  email: string;
  senha_hash: string;
  telefone: string;
  municipio: string;
  uf: string;
  perfil: PerfilUsuario;
  status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';
  candidato_id: number | null;
  instrutor_id: number | null;
}

export async function findUserByEmailWithPassword(
  email: string
): Promise<UserWithPasswordRow | null> {
  const rows = await query<UserWithPasswordRow>(
    `SELECT u.id, u.nome, u.email, u.senha_hash, u.telefone, u.municipio, u.uf,
            u.perfil, u.status_conta, c.id AS candidato_id, i.id AS instrutor_id
       FROM usuarios u
       LEFT JOIN candidatos c ON c.usuario_id = u.id
       LEFT JOIN instrutores i ON i.usuario_id = u.id
      WHERE LOWER(u.email) = LOWER($1)
      LIMIT 1`,
    [email]
  );
  return rows[0] ?? null;
}

export async function findFullProfileByUserId(userId: number): Promise<DbRow | null> {
  const rows = await query<DbRow>(
    `SELECT u.id, u.nome, u.email, u.telefone, u.municipio, u.uf, u.perfil, u.status_conta,
            u.criado_em,
            c.id AS candidato_id, c.objetivo, c.categoria,
            i.id AS instrutor_id, i.status_validacao, i.preco_hora, i.nota_media,
            i.total_avaliacoes, i.regiao_atuacao, i.bio, i.autorizacao_numero,
            i.autorizacao_validade, i.justificativa_validacao, i.aceita_solicitacoes,
            i.atende_sem_veiculo, i.latitude, i.longitude
       FROM usuarios u
       LEFT JOIN candidatos c ON c.usuario_id = u.id
       LEFT JOIN instrutores i ON i.usuario_id = u.id
      WHERE u.id = $1
      LIMIT 1`,
    [userId]
  );
  return rows[0] ?? null;
}

export async function createUser(
  conn: DbClient,
  data: {
    nome: string;
    email: string;
    senhaHash: string;
    telefone: string;
    municipio: string;
    uf: string;
    perfil: 'CANDIDATO' | 'INSTRUTOR';
  }
): Promise<number> {
  const res = await conn.execute(
    `INSERT INTO usuarios (nome, email, senha_hash, telefone, municipio, uf, perfil, status_conta)
     VALUES ($1, $2, $3, $4, $5, $6, $7, 'ATIVO')
     RETURNING id`,
    [data.nome, data.email, data.senhaHash, data.telefone, data.municipio, data.uf, data.perfil]
  );
  return res.insertId;
}

export async function createCandidateProfile(
  conn: DbClient,
  usuarioId: number,
  objetivo: string,
  categoria: string
): Promise<number> {
  const res = await conn.execute(
    `INSERT INTO candidatos (usuario_id, objetivo, categoria)
     VALUES ($1, $2, $3)
     RETURNING id`,
    [usuarioId, objetivo, categoria]
  );
  return res.insertId;
}

export async function createInstructorProfile(
  conn: DbClient,
  usuarioId: number,
  data: {
    precoHora: number;
    regiaoAtuacao: string;
    bio: string | null;
    autorizacaoNumero: string | null;
    autorizacaoValidade: string | null;
  }
): Promise<number> {
  const res = await conn.execute(
    `INSERT INTO instrutores
       (usuario_id, status_validacao, preco_hora, regiao_atuacao, bio, autorizacao_numero, autorizacao_validade)
     VALUES ($1, 'PENDENTE', $2, $3, $4, $5, $6)
     RETURNING id`,
    [
      usuarioId,
      data.precoHora,
      data.regiaoAtuacao,
      data.bio,
      data.autorizacaoNumero,
      data.autorizacaoValidade,
    ]
  );
  return res.insertId;
}

export async function updateUserBasic(
  userId: number,
  fields: { nome?: string; telefone?: string; municipio?: string; uf?: string }
): Promise<void> {
  const sets: string[] = [];
  const params: unknown[] = [];

  if (fields.nome !== undefined) {
    params.push(fields.nome);
    sets.push(`nome = $${params.length}`);
  }
  if (fields.telefone !== undefined) {
    params.push(fields.telefone);
    sets.push(`telefone = $${params.length}`);
  }
  if (fields.municipio !== undefined) {
    params.push(fields.municipio);
    sets.push(`municipio = $${params.length}`);
  }
  if (fields.uf !== undefined) {
    params.push(fields.uf);
    sets.push(`uf = $${params.length}`);
  }

  if (sets.length === 0) return;
  params.push(userId);
  await execute(`UPDATE usuarios SET ${sets.join(', ')} WHERE id = $${params.length}`, params);
}

export async function updateCandidateFields(
  usuarioId: number,
  fields: { objetivo?: string; categoria?: string }
): Promise<void> {
  const sets: string[] = [];
  const params: unknown[] = [];
  if (fields.objetivo !== undefined) {
    params.push(fields.objetivo);
    sets.push(`objetivo = $${params.length}`);
  }
  if (fields.categoria !== undefined) {
    params.push(fields.categoria);
    sets.push(`categoria = $${params.length}`);
  }
  if (sets.length === 0) return;
  params.push(usuarioId);
  await execute(
    `UPDATE candidatos SET ${sets.join(', ')} WHERE usuario_id = $${params.length}`,
    params
  );
}

export async function listAllUsersAdmin(perfil?: string): Promise<DbRow[]> {
  const where = perfil ? 'WHERE u.perfil = $1' : '';
  const params = perfil ? [perfil] : [];
  return query<DbRow>(
    `SELECT u.id, u.nome, u.email, u.telefone, u.municipio, u.uf, u.perfil, u.status_conta,
            u.criado_em, c.objetivo, c.categoria, i.status_validacao, i.preco_hora, i.nota_media
       FROM usuarios u
       LEFT JOIN candidatos c ON c.usuario_id = u.id
       LEFT JOIN instrutores i ON i.usuario_id = u.id
       ${where}
      ORDER BY u.criado_em DESC`,
    params
  );
}
