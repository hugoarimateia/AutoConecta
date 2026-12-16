import { Router } from 'express';
import * as vehicleCtrl from '../controllers/vehicle.controller';
import { requireAuth, requireRoles } from '../middlewares/auth.middleware';

const router = Router();

router.use(requireAuth, requireRoles('INSTRUTOR'));
router.get('/', vehicleCtrl.list);
router.post('/', vehicleCtrl.create);
router.patch('/:id', vehicleCtrl.update);
router.delete('/:id', vehicleCtrl.remove);

export default router;
