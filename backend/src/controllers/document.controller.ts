import { Request, Response, NextFunction } from 'express';
import { TIPOS_DOCUMENTO } from '../config/constants';
import * as documentService from '../services/document.service';
import { Errors } from '../utils/errors';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const instrutorId = req.query.instrutor_id ? Number(req.query.instrutor_id) : undefined;
    const documentos = await documentService.listDocuments(req.user!, instrutorId);
    res.status(200).json({ documentos });
  } catch (err) {
    next(err);
  }
}

export async function upload(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const tipo = String(req.body?.tipo || 'CREDENCIAL_INSTRUTOR');
    if (!(TIPOS_DOCUMENTO as readonly string[]).includes(tipo)) {
      throw Errors.badRequest('Tipo de documento inválido.');
    }
    const documento = await documentService.uploadInstructorDocument(
      req.user!,
      tipo,
      req.uploadedFile,
      req.ip
    );
    res.status(201).json({ documento });
  } catch (err) {
    next(err);
  }
}

export async function download(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de documento inválido.');
    const doc = await documentService.getDownloadableDocument(req.user!, id);
    const safeFilename = doc.nomeOriginal.replace(/["\r\n]/g, '');
    res.setHeader('Content-Type', doc.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${safeFilename}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(200).send(doc.buffer);
  } catch (err) {
    next(err);
  }
}
