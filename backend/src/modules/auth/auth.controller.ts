import { Request, Response, NextFunction } from 'express';
import { authService } from './auth.service';
import { sendSuccess, sendError } from '../../utils/response';

export class AuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.register(req.body);
      sendSuccess(res, 'Registration successful', result, 201);
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { identifier, password } = req.body;
      const result = await authService.login(identifier, password);
      sendSuccess(res, 'Login successful', result);
    } catch (err: any) {
      sendError(res, err.message, 401);
    }
  }

  async sendOtp(req: Request, res: Response, next: NextFunction) {
    try {
      const { phone } = req.body;
      const result = await authService.sendOtp(phone);
      sendSuccess(res, result.message, result);
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }

  async verifyOtp(req: Request, res: Response, next: NextFunction) {
    try {
      const { phone, otp } = req.body;
      const result = await authService.verifyOtp(phone, otp);
      sendSuccess(res, 'OTP verified successfully', result);
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }

  async getMe(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        sendError(res, 'Unauthorized', 401);
        return;
      }
      const user = await authService.getMe(req.user.id);
      sendSuccess(res, 'User profile fetched successfully', user);
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }

  async completeProfile(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        sendError(res, 'Unauthorized', 401);
        return;
      }
      const updated = await authService.completeProfile(req.user.id, req.body);
      sendSuccess(res, 'Profile updated successfully', updated);
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }

  async logout(req: Request, res: Response) {
    sendSuccess(res, 'Logged out successfully');
  }
}

export const authController = new AuthController();

