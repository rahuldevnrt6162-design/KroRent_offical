import { Router } from 'express';
import { listingsController } from './listings.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRole } from '../../middlewares/role.middleware';
import { validateRequest } from '../../middlewares/validate.middleware';
import { createListingSchema } from './listings.validator';
import { Role } from '@prisma/client';

const router = Router();

router.get('/', listingsController.getAll);
router.get('/provider/my-listings', authenticate, requireRole(Role.PROVIDER, Role.ADMIN), listingsController.getMyListings);
router.get('/:id', listingsController.getBySlugOrId);
router.post('/', authenticate, requireRole(Role.PROVIDER, Role.ADMIN), validateRequest(createListingSchema), listingsController.create);
router.put('/:id', authenticate, requireRole(Role.PROVIDER, Role.ADMIN), listingsController.update);
router.delete('/:id', authenticate, requireRole(Role.PROVIDER, Role.ADMIN), listingsController.delete);

export default router;

