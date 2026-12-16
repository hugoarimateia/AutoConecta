import { Router } from 'express';
import * as adminCtrl from '../controllers/admin.controller';
import { requireAuth, requireRoles } from '../middlewares/auth.middleware';

const router = Router();

router.use(requireAuth, requireRoles('ADMIN'));

router.get('/dashboard', adminCtrl.dashboard);
router.get('/instrutores', adminCtrl.listInstructors);
router.patch('/instrutores/:id/validacao', adminCtrl.validateInstructor);
router.get('/usuarios', adminCtrl.listUsers);
router.get('/agendamentos', adminCtrl.listBookings);
router.get('/pagamentos', adminCtrl.listPayments);
router.get('/denuncias', adminCtrl.listComplaints);
router.patch('/denuncias/:id', adminCtrl.decideComplaint);
router.get('/auditoria', adminCtrl.listAudit);

export default router;
