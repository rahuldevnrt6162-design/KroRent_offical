import { Router } from 'express';
import { categoriesController } from './categories.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRole } from '../../middlewares/role.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.get('/', categoriesController.getAll);
router.get('/:slug', categoriesController.getBySlug);
router.post('/', authenticate, requireRole(Role.ADMIN), categoriesController.create);
router.put('/:id', authenticate, requireRole(Role.ADMIN), categoriesController.update);
router.delete('/:id', authenticate, requireRole(Role.ADMIN), categoriesController.delete);

export default router;

