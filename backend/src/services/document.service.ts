import crypto from 'node:crypto';
import * as documentRepo from '../repositories/document.repository';
import * as storageService from './storage.service';
import { logAudit } from './audit.service';
import { UploadedMemoryFile } from '../middlewares/upload.middleware';
import { AuthUser } from '../types';
import { Errors } from '../utils/errors';

export async function listDocuments(authUser: AuthUser, targetInstrutorId?: number) {
  if (authUser.perfil === 'ADMIN') {
    if (!targetInstrutorId) {
      throw Errors.badRequest('Informe o parâmetro instrutor_id para consultar documentos.');
    }
    return documentRepo.listDocumentsByInstructor(targetInstrutorId);
  }

  if (authUser.perfil === 'INSTRUTOR' && authUser.instrutorId) {
    return documentRepo.listDocumentsByInstructor(authUser.instrutorId);
  }

  throw Errors.forbidden('Acesso restrito a instrutores e administradores.');
}

export async function uploadInstructorDocument(
  authUser: AuthUser,
  tipo: string,
  file: UploadedMemoryFile | undefined,
  ipOrigem?: string
) {
  if (authUser.perfil !== 'INSTRUTOR' || !authUser.instrutorId) {
    throw Errors.forbidden('Apenas instrutores podem enviar documentos profissionais.');
  }
  if (!file) {
    throw Errors.badRequest('Selecione um arquivo válido para envio.');
  }

  const storedName = `${Date.now()}_${crypto.randomUUID()}${file.extension}`;
  const relativeKey = `uploads/instrutor_${authUser.instrutorId}/${storedName}`;

  await storageService.uploadPrivateObject(relativeKey, file.buffer, file.mimetype);

  let docId: number;
  try {
    docId = await documentRepo.insertDocument({
      instrutorId: authUser.instrutorId,
      tipo,
      nomeOriginal: file.originalname,
      nomeArmazenado: storedName,
      caminhoPrivado: relativeKey,
      mimeType: file.mimetype,
      tamanhoBytes: file.size,
    });
  } catch (err) {
    await storageService.deletePrivateObject(relativeKey);
    throw err;
  }

  await logAudit({
    responsavelId: authUser.id,
    entidade: 'DOCUMENTO_INSTRUTOR',
    entidadeId: docId,
    acao: 'DOCUMENTO_ENVIADO',
    detalhes: `Instrutor #${authUser.instrutorId} enviou documento demonstrativo (${tipo}).`,
    ipOrigem,
  });

  const docs = await documentRepo.listDocumentsByInstructor(authUser.instrutorId);
  return docs.find((d) => Number(d.id) === docId) ?? docs[0];
}

export async function getDownloadableDocument(authUser: AuthUser, documentId: number) {
  const doc = await documentRepo.findDocumentById(documentId);
  if (!doc) throw Errors.notFound('Documento não encontrado.');

  const isOwner =
    authUser.perfil === 'INSTRUTOR' &&
    authUser.instrutorId &&
    Number(doc.instrutor_id) === authUser.instrutorId;
  const isAdmin = authUser.perfil === 'ADMIN';

  if (!isOwner && !isAdmin) {
    throw Errors.forbidden('RN05: Você não tem permissão para visualizar este documento privado.');
  }

  const buffer = await storageService.downloadPrivateObject(String(doc.caminho_privado));

  return {
    buffer,
    nomeOriginal: String(doc.nome_original),
    mimeType: String(doc.mime_type),
  };
}
