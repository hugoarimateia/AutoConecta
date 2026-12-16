import { Router } from 'express';
import * as instructorCtrl from '../controllers/instructor.controller';
import * as reviewCtrl from '../controllers/review.controller';
import { requireAuth, requireRoles } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', instructorCtrl.search);
router.patch('/me', requireAuth, requireRoles('INSTRUTOR'), instructorCtrl.updateMe);
router.get('/:id', instructorCtrl.getPublicById);
router.get('/:id/disponibilidade', instructorCtrl.getAvailabilitySlots);
router.get('/:id/avaliacoes', reviewCtrl.listByInstructor);

export default router;
