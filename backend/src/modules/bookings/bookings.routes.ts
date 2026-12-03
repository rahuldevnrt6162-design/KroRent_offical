import { Router } from 'express';
import { bookingsController } from './bookings.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRole } from '../../middlewares/role.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.post('/', authenticate, bookingsController.create);
router.get('/my-bookings', authenticate, bookingsController.getMyBookings);
router.get('/provider/requests', authenticate, requireRole(Role.PROVIDER, Role.ADMIN), bookingsController.getProviderRequests);
router.get('/:id', authenticate, bookingsController.getById);
router.put('/:id/status', authenticate, bookingsController.updateStatus);

export default router;

