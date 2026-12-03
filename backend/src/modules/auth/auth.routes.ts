import { Router } from 'express';
import { authController } from './auth.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { validateRequest } from '../../middlewares/validate.middleware';
import { registerSchema, loginSchema, sendOtpSchema, verifyOtpSchema, completeProfileSchema } from './auth.validator';

const router = Router();

router.post('/register', validateRequest(registerSchema), authController.register);
router.post('/login', validateRequest(loginSchema), authController.login);
router.post('/otp/send', validateRequest(sendOtpSchema), authController.sendOtp);
router.post('/otp/verify', validateRequest(verifyOtpSchema), authController.verifyOtp);
router.get('/me', authenticate, authController.getMe);
router.post('/complete-profile', authenticate, validateRequest(completeProfileSchema), authController.completeProfile);
router.post('/logout', authenticate, authController.logout);

export default router;

