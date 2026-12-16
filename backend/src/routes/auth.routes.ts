import { Router } from 'express';
import * as authCtrl from '../controllers/auth.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { authRateLimiter } from '../middlewares/ratelimit.middleware';

const router = Router();
const limitLogin = authRateLimiter(15, 60_000);
const limitRegister = authRateLimiter(10, 60_000);

router.post('/register', limitRegister, authCtrl.register);
router.post('/login', limitLogin, authCtrl.login);
router.post('/logout', authCtrl.logout);
router.get('/me', requireAuth, authCtrl.me);

export default router;
