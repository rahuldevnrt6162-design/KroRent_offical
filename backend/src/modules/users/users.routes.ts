import { Router } from 'express';
import { usersController } from './users.controller';
import { authenticate } from '../../middlewares/auth.middleware';

const router = Router();

router.get('/profile', authenticate, usersController.getProfile);
router.put('/profile', authenticate, usersController.updateProfile);
router.get('/addresses', authenticate, usersController.getAddresses);
router.post('/addresses', authenticate, usersController.addAddress);
router.delete('/addresses/:id', authenticate, usersController.deleteAddress);

export default router;

