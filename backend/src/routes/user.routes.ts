import { Router } from 'express';
import * as userCtrl from '../controllers/user.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

router.get('/me', requireAuth, userCtrl.getMe);
router.patch('/me', requireAuth, userCtrl.updateMe);

export default router;
