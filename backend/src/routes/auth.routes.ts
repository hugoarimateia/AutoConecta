import { Router } from 'express';
import * as authCtrl from '../controllers/auth.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { authRateLimiter } from '../middlewares/ratelimit.middleware';

const router = Router();
const limitAuth = authRateLimiter(20, 60_000);

router.post('/register', limitAuth, authCtrl.register);
router.post('/login', limitAuth, authCtrl.login);
router.post('/logout', authCtrl.logout);
router.get('/me', requireAuth, authCtrl.me);

export default router;
