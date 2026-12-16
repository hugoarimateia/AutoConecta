import { Router } from 'express';
import * as documentCtrl from '../controllers/document.controller';
import { requireAuth, requireRoles } from '../middlewares/auth.middleware';
import { uploadDocumentSingle } from '../middlewares/upload.middleware';

const router = Router();

router.use(requireAuth, requireRoles('INSTRUTOR', 'ADMIN'));
router.get('/', documentCtrl.list);
router.post('/', requireRoles('INSTRUTOR'), uploadDocumentSingle('arquivo'), documentCtrl.upload);
router.get('/:id/download', documentCtrl.download);

export default router;
