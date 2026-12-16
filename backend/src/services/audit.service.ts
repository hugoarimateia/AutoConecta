import { DbClient } from '../config/database';
import * as auditRepo from '../repositories/audit.repository';

export async function logAudit(
  input: auditRepo.CreateAuditInput,
  conn?: DbClient
): Promise<void> {
  await auditRepo.insertAudit(input, conn);
}

export async function getAuditLogs(filters: {
  entidade?: string;
  acao?: string;
  limit?: number;
}) {
  return auditRepo.listAuditLogs(filters);
}
