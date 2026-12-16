import { Router } from 'express';
import * as complaintCtrl from '../controllers/complaint.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

router.use(requireAuth);
router.get('/', complaintCtrl.list);
router.post('/', complaintCtrl.create);

export default router;
