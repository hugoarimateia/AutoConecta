import { Router } from 'express';
import * as bookingCtrl from '../controllers/booking.controller';
import * as lessonCtrl from '../controllers/lesson.controller';
import * as paymentCtrl from '../controllers/payment.controller';
import * as reviewCtrl from '../controllers/review.controller';
import * as messageCtrl from '../controllers/message.controller';
import { requireAuth, requireRoles } from '../middlewares/auth.middleware';

const router = Router();

router.use(requireAuth);

router.get('/', bookingCtrl.list);
router.post('/', requireRoles('CANDIDATO'), bookingCtrl.create);
router.get('/:id', bookingCtrl.getById);
router.patch('/:id/status', bookingCtrl.updateStatus);
router.post('/:id/reagendar', requireRoles('CANDIDATO', 'INSTRUTOR'), bookingCtrl.proposeReschedule);
router.post(
  '/:id/responder-reagendamento',
  requireRoles('CANDIDATO', 'INSTRUTOR'),
  bookingCtrl.respondReschedule
);

// Registro de aula (US12)
router.post('/:id/iniciar', requireRoles('INSTRUTOR'), lessonCtrl.start);
router.post('/:id/concluir', requireRoles('INSTRUTOR'), lessonCtrl.complete);

// Pagamento demonstrativo vinculado ao agendamento (US06)
router.post('/:id/pagamento', requireRoles('CANDIDATO', 'ADMIN'), paymentCtrl.createForBooking);

// Avaliação vinculada ao agendamento concluído (US07 / RN06)
router.post('/:id/avaliacao', requireRoles('CANDIDATO'), reviewCtrl.createForBooking);

// Mensagens vinculadas ao agendamento autorizado (US15)
router.get('/:id/mensagens', requireRoles('CANDIDATO', 'INSTRUTOR'), messageCtrl.list);
router.post('/:id/mensagens', requireRoles('CANDIDATO', 'INSTRUTOR'), messageCtrl.create);

export default router;
