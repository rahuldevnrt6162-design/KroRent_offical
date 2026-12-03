import { Router } from 'express';
import { providersController } from './providers.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRole } from '../../middlewares/role.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.get('/dashboard', authenticate, requireRole(Role.PROVIDER, Role.ADMIN), providersController.getDashboard);
router.get('/payouts', authenticate, requireRole(Role.PROVIDER, Role.ADMIN), providersController.getPayouts);
router.post('/payouts', authenticate, requireRole(Role.PROVIDER, Role.ADMIN), providersController.requestPayout);
router.post('/kyc', authenticate, requireRole(Role.PROVIDER, Role.ADMIN), providersController.submitKyc);

export default router;

