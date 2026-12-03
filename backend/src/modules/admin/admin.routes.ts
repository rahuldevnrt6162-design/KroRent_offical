import { Router } from 'express';
import { adminController } from './admin.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRole } from '../../middlewares/role.middleware';
import { Role } from '@prisma/client';

const router = Router();

// Protect all admin routes with authentication & ADMIN role
router.use(authenticate, requireRole(Role.ADMIN));

router.get('/dashboard', adminController.getDashboard);
router.get('/users', adminController.getUsers);
router.put('/users/:id/status', adminController.updateUserStatus);
router.get('/providers', adminController.getProviders);
router.put('/providers/:id/kyc', adminController.updateKycStatus);
router.get('/listings', adminController.getAllListings);
router.put('/listings/:id/status', adminController.updateListingStatus);
router.get('/bookings', adminController.getAllBookings);
router.get('/coupons', adminController.getCoupons);
router.post('/coupons', adminController.createCoupon);
router.get('/tickets', adminController.getTickets);
router.put('/tickets/:id', adminController.updateTicket);

export default router;

