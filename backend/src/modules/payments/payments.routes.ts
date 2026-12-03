import { Router } from 'express';
import { paymentsController } from './payments.controller';
import { authenticate } from '../../middlewares/auth.middleware';

const router = Router();

router.post('/create-order', authenticate, paymentsController.createOrder);
router.post('/verify', authenticate, paymentsController.verifyPayment);
router.get('/history', authenticate, paymentsController.getHistory);

export default router;

