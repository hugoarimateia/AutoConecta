import { Request, Response, NextFunction } from 'express';
import { createComplaintSchema } from '../validators/complaint.validator';
import * as complaintService from '../services/complaint.service';

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = createComplaintSchema.parse(req.body);
    const denuncia = await complaintService.createComplaint(req.user!, parsed, req.ip);
    res.status(201).json({ denuncia });
  } catch (err) {
    next(err);
  }
}

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const denuncias = await complaintService.listMyComplaints(req.user!);
    res.status(200).json({ denuncias });
  } catch (err) {
    next(err);
  }
}
