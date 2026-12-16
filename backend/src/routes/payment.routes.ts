import { Router } from 'express';
import * as paymentCtrl from '../controllers/payment.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

router.use(requireAuth);
router.get('/', paymentCtrl.list);
router.post('/:id/simular', paymentCtrl.simulate);

export default router;
