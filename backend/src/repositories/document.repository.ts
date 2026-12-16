import { DbClient, DbRow, execute, query } from '../config/database';

export async function listDocumentsByInstructor(instrutorId: number): Promise<DbRow[]> {
  return query<DbRow>(
    `SELECT id, instrutor_id, tipo, status, nome_original, mime_type, tamanho_bytes,
            observacao_admin, criado_em, atualizado_em
       FROM documentos_instrutor
      WHERE instrutor_id = $1
      ORDER BY criado_em DESC`,
    [instrutorId]
  );
}

export async function findDocumentById(id: number): Promise<DbRow | null> {
  const rows = await query<DbRow>(
    `SELECT d.*, i.usuario_id AS instrutor_usuario_id
       FROM documentos_instrutor d
       INNER JOIN instrutores i ON i.id = d.instrutor_id
      WHERE d.id = $1
      LIMIT 1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function insertDocument(data: {
  instrutorId: number;
  tipo: string;
  nomeOriginal: string;
  nomeArmazenado: string;
  caminhoPrivado: string;
  mimeType: string;
  tamanhoBytes: number;
}): Promise<number> {
  const res = await execute(
    `INSERT INTO documentos_instrutor
       (instrutor_id, tipo, status, nome_original, nome_armazenado, caminho_privado, mime_type, tamanho_bytes)
     VALUES ($1, $2, 'PENDENTE', $3, $4, $5, $6, $7)
     RETURNING id`,
    [
      data.instrutorId,
      data.tipo,
      data.nomeOriginal,
      data.nomeArmazenado,
      data.caminhoPrivado,
      data.mimeType,
      data.tamanhoBytes,
    ]
  );
  return res.insertId;
}

export async function deleteDocumentById(id: number): Promise<void> {
  await execute('DELETE FROM documentos_instrutor WHERE id = $1', [id]);
}

export async function updateDocumentStatus(
  conn: DbClient,
  docId: number,
  instrutorId: number,
  status: string,
  observacao?: string
): Promise<void> {
  await conn.execute(
    `UPDATE documentos_instrutor
        SET status = $1, observacao_admin = $2
      WHERE id = $3 AND instrutor_id = $4`,
    [status, observacao ?? null, docId, instrutorId]
  );
}
