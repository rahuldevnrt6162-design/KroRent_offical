import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes';
import usersRoutes from '../modules/users/users.routes';
import providersRoutes from '../modules/providers/providers.routes';
import categoriesRoutes from '../modules/categories/categories.routes';
import listingsRoutes from '../modules/listings/listings.routes';
import bookingsRoutes from '../modules/bookings/bookings.routes';
import paymentsRoutes from '../modules/payments/payments.routes';
import reviewsRoutes from '../modules/reviews/reviews.routes';
import favouritesRoutes from '../modules/favourites/favourites.routes';
import notificationsRoutes from '../modules/notifications/notifications.routes';
import adminRoutes from '../modules/admin/admin.routes';
import uploadsRoutes from '../modules/uploads/uploads.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', usersRoutes);
router.use('/providers', providersRoutes);
router.use('/categories', categoriesRoutes);
router.use('/listings', listingsRoutes);
router.use('/bookings', bookingsRoutes);
router.use('/payments', paymentsRoutes);
router.use('/reviews', reviewsRoutes);
router.use('/favourites', favouritesRoutes);
router.use('/notifications', notificationsRoutes);
router.use('/admin', adminRoutes);
router.use('/uploads', uploadsRoutes);

export default router;

