import { Router } from 'express';
import { testDatabaseConnection } from '../config/database';
import { env } from '../config/env';
import { requireAuth, requireRoles } from '../middlewares/auth.middleware';
import * as lessonCtrl from '../controllers/lesson.controller';
import * as reviewCtrl from '../controllers/review.controller';

import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import instructorRoutes from './instructor.routes';
import vehicleRoutes from './vehicle.routes';
import availabilityRoutes from './availability.routes';
import bookingRoutes from './booking.routes';
import paymentRoutes from './payment.routes';
import documentRoutes from './document.routes';
import complaintRoutes from './complaint.routes';
import adminRoutes from './admin.routes';

const router = Router();

router.get('/health', async (_req, res) => {
  const dbOk = await testDatabaseConnection();
  res.status(dbOk ? 200 : 503).json({
    status: dbOk ? 'ok' : 'degraded',
    service: 'autoconecta-api',
    database: dbOk ? 'connected' : 'disconnected',
    demoMode: env.DEMO_MODE,
    timezone: env.TZ,
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/usuarios', userRoutes);
router.use('/instrutores', instructorRoutes);
router.use('/veiculos', vehicleRoutes);
router.use('/disponibilidades', availabilityRoutes);
router.use('/agendamentos', bookingRoutes);
router.use('/pagamentos', paymentRoutes);
router.use('/documentos', documentRoutes);
router.use('/denuncias', complaintRoutes);
router.use('/admin', adminRoutes);

router.get('/registros-aula', requireAuth, lessonCtrl.list);
router.get('/avaliacoes/minhas', requireAuth, requireRoles('CANDIDATO'), reviewCtrl.listMine);

export default router;
