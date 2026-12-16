import path from 'node:path';
import type { NextFunction, Request, Response } from 'express';
import Busboy from 'busboy';
import { UPLOAD_LIMITS } from '../config/constants';
import { Errors } from '../utils/errors';

export interface UploadedMemoryFile {
  fieldname: string;
  originalname: string;
  mimetype: string;
  buffer: Buffer;
  size: number;
  extension: string;
}

declare global {
  namespace Express {
    interface Request {
      uploadedFile?: UploadedMemoryFile;
    }
  }
}

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.txt']);

function validateMagicBytes(ext: string, buffer: Buffer): boolean {
  if (buffer.length === 0) return false;
  if (ext === '.pdf') {
    return buffer.subarray(0, 4).toString('ascii') === '%PDF';
  }
  if (ext === '.png') {
    return (
      buffer.length >= 4 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (ext === '.txt') {
    const sample = buffer.subarray(0, Math.min(buffer.length, 512));
    return !sample.includes(0x00);
  }
  return false;
}

export function uploadDocumentSingle(fieldName: string) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const contentType = req.headers['content-type'] || '';
    if (!contentType.toLowerCase().includes('multipart/form-data')) {
      next(Errors.badRequest('Content-Type multipart/form-data obrigatório para envio de arquivo.'));
      return;
    }

    let settled = false;
    const finishWithError = (err: unknown) => {
      if (settled) return;
      settled = true;
      next(err);
    };

    const busboy = Busboy({
      headers: req.headers,
      limits: {
        files: 1,
        fileSize: UPLOAD_LIMITS.MAX_SIZE_BYTES,
      },
    });

    const fields: Record<string, string> = {};
    let parsedFile: UploadedMemoryFile | undefined;
    let fileTooLarge = false;
    let fileValidationError: Error | null = null;

    busboy.on('field', (name, val) => {
      fields[name] = val;
    });

    busboy.on('file', (name, stream, info) => {
      if (name !== fieldName) {
        stream.resume();
        return;
      }

      const ext = path.extname(info.filename || '').toLowerCase();
      const mimeOk = (UPLOAD_LIMITS.ALLOWED_MIMES as readonly string[]).includes(info.mimeType);
      const extOk = ALLOWED_EXTENSIONS.has(ext);
      if (!mimeOk || !extOk) {
        fileValidationError = Errors.badRequest(
          'Formato de arquivo inválido. Envie PDF, PNG, JPG ou TXT de até 5 MB.'
        );
        stream.resume();
        return;
      }

      const chunks: Buffer[] = [];
      stream.on('data', (chunk: Buffer) => {
        chunks.push(chunk);
      });
      stream.on('limit', () => {
        fileTooLarge = true;
      });
      stream.on('end', () => {
        if (fileTooLarge || fileValidationError) return;
        const buffer = Buffer.concat(chunks);
        if (!validateMagicBytes(ext, buffer)) {
          fileValidationError = Errors.badRequest(
            'Conteúdo do arquivo incompatível com a extensão declarada.'
          );
          return;
        }
        parsedFile = {
          fieldname: name,
          originalname: path.basename(info.filename || `documento${ext}`),
          mimetype: info.mimeType,
          buffer,
          size: buffer.length,
          extension: ext,
        };
      });
    });

    busboy.on('error', (err: Error) => {
      finishWithError(Errors.badRequest(`Erro ao processar upload: ${err.message}`));
    });

    busboy.on('finish', () => {
      if (settled) return;
      if (fileTooLarge) {
        finishWithError(Errors.badRequest('Arquivo excede o limite máximo permitido (5 MB).'));
        return;
      }
      if (fileValidationError) {
        finishWithError(fileValidationError);
        return;
      }
      req.body = { ...(req.body || {}), ...fields };
      req.uploadedFile = parsedFile;
      settled = true;
      next();
    });

    // Em Node/Express quando req.body já foi lido como Buffer ou stream normal
    if (Buffer.isBuffer(req.body)) {
      busboy.end(req.body);
    } else {
      req.pipe(busboy);
    }
  };
}
