import { Request, Response, NextFunction } from 'express';
import {
  updateComplaintAdminSchema,
  validateInstructorSchema,
} from '../validators/admin.validator';
import * as adminService from '../services/admin.service';
import { Errors } from '../utils/errors';

export async function dashboard(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await adminService.getAdminDashboard();
    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
}

export async function listInstructors(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const status =
      typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
    const instrutores = await adminService.listInstructorsForValidation(status);
    res.status(200).json({ instrutores });
  } catch (err) {
    next(err);
  }
}

export async function validateInstructor(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de instrutor inválido.');
    const parsed = validateInstructorSchema.parse(req.body);
    const instrutor = await adminService.decideInstructorValidation(req.user!, id, parsed, req.ip);
    res.status(200).json({ instrutor });
  } catch (err) {
    next(err);
  }
}

export async function listUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const perfil =
      typeof req.query.perfil === 'string' && req.query.perfil ? req.query.perfil : undefined;
    const usuarios = await adminService.listUsersAdmin(perfil);
    res.status(200).json({ usuarios });
  } catch (err) {
    next(err);
  }
}

export async function listBookings(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const status =
      typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
    const agendamentos = await adminService.listBookingsAdmin(status);
    res.status(200).json({ agendamentos });
  } catch (err) {
    next(err);
  }
}

export async function listPayments(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const status =
      typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
    const pagamentos = await adminService.listPaymentsAdmin(status);
    res.status(200).json({ pagamentos });
  } catch (err) {
    next(err);
  }
}

export async function listComplaints(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const status =
      typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
    const denuncias = await adminService.listComplaintsAdmin(status);
    res.status(200).json({ denuncias });
  } catch (err) {
    next(err);
  }
}

export async function decideComplaint(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de denúncia inválido.');
    const parsed = updateComplaintAdminSchema.parse(req.body);
    const denuncia = await adminService.decideComplaintAdmin(req.user!, id, parsed, req.ip);
    res.status(200).json({ denuncia });
  } catch (err) {
    next(err);
  }
}

export async function listAudit(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const entidade =
      typeof req.query.entidade === 'string' && req.query.entidade ? req.query.entidade : undefined;
    const acao = typeof req.query.acao === 'string' && req.query.acao ? req.query.acao : undefined;
    const limit = req.query.limit ? Number(req.query.limit) : 100;
    const auditoria = await adminService.listAuditAdmin({ entidade, acao, limit });
    res.status(200).json({ auditoria });
  } catch (err) {
    next(err);
  }
}
