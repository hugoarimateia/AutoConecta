import { Router } from 'express';
import * as availabilityCtrl from '../controllers/availability.controller';
import { requireAuth, requireRoles } from '../middlewares/auth.middleware';

const router = Router();

router.use(requireAuth, requireRoles('INSTRUTOR'));
router.get('/', availabilityCtrl.list);
router.post('/', availabilityCtrl.create);
router.patch('/:id', availabilityCtrl.update);
router.delete('/:id', availabilityCtrl.remove);

export default router;
