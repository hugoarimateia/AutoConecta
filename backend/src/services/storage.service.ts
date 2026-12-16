import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env';
import { isWorkersRuntime } from '../config/runtime';
import { Errors } from '../utils/errors';

function sanitizeStorageKey(key: string): string {
  const normalized = key.replace(/\\/g, '/').replace(/^\/+/, '');
  if (normalized.includes('..')) {
    throw Errors.badRequest('Chave de armazenamento inválida.');
  }
  return normalized;
}

function getSupabaseAdminClient() {
  if (!env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) {
    throw new Error('SUPABASE_URL e SUPABASE_SECRET_KEY são obrigatórios no driver supabase.');
  }
  return createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function resolveLocalPath(relativeKey: string): string {
  const cleanKey = sanitizeStorageKey(relativeKey);
  const baseDir = path.resolve(env.STORAGE_DIR);
  const resolved = path.resolve(baseDir, cleanKey);
  if (!resolved.startsWith(baseDir + path.sep) && resolved !== baseDir) {
    throw Errors.forbidden('Acesso fora do diretório de armazenamento privado bloqueado.');
  }
  return resolved;
}

export async function uploadPrivateObject(
  objectKey: string,
  buffer: Buffer,
  contentType: string
): Promise<string> {
  const cleanKey = sanitizeStorageKey(objectKey);

  if (env.STORAGE_DRIVER === 'supabase') {
    const supabase = getSupabaseAdminClient();
    const { error } = await supabase.storage
      .from(env.SUPABASE_STORAGE_BUCKET)
      .upload(cleanKey, buffer, {
        contentType,
        upsert: false,
      });
    if (error) {
      throw new Error(`Falha no upload ao Supabase Storage: ${error.message}`);
    }
    return cleanKey;
  }

  if (isWorkersRuntime()) {
    throw new Error(
      'Armazenamento local em disco indisponível em Cloudflare Workers. Configure SUPABASE_URL e SUPABASE_SECRET_KEY.'
    );
  }

  const target = resolveLocalPath(cleanKey);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, buffer);
  return cleanKey;
}

export async function downloadPrivateObject(objectKey: string): Promise<Buffer> {
  const cleanKey = sanitizeStorageKey(objectKey);

  if (env.STORAGE_DRIVER === 'supabase') {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase.storage
      .from(env.SUPABASE_STORAGE_BUCKET)
      .download(cleanKey);
    if (error || !data) {
      throw Errors.notFound('Arquivo não encontrado no armazenamento privado em nuvem.');
    }
    const arrayBuffer = await data.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }

  if (isWorkersRuntime()) {
    throw Errors.notFound('Armazenamento local indisponível em Workers.');
  }

  // Fallback seguro para legado se caminho antigo existir dentro de STORAGE_DIR
  const target = path.isAbsolute(objectKey) ? objectKey : resolveLocalPath(cleanKey);
  if (!fs.existsSync(target)) {
    throw Errors.notFound('Arquivo não encontrado no armazenamento privado.');
  }
  return fs.readFileSync(target);
}

export async function deletePrivateObject(objectKey: string): Promise<void> {
  const cleanKey = sanitizeStorageKey(objectKey);
  try {
    if (env.STORAGE_DRIVER === 'supabase') {
      const supabase = getSupabaseAdminClient();
      await supabase.storage.from(env.SUPABASE_STORAGE_BUCKET).remove([cleanKey]);
      return;
    }
    if (!isWorkersRuntime()) {
      const target = resolveLocalPath(cleanKey);
      if (fs.existsSync(target)) {
        fs.unlinkSync(target);
      }
    }
  } catch {
    // Melhor esforço na remoção de órfãos para não mascarar o erro principal
  }
}
