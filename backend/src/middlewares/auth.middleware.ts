import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/token';
import prisma from '../config/database';
import { sendError } from '../utils/response';

export const authenticate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      sendError(res, 'Authentication token missing or invalid format', 401);
      return;
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyAccessToken(token);

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: {
        providerProfile: { select: { id: true, kycStatus: true } },
      },
    });

    if (!user) {
      sendError(res, 'User not found or session expired', 401);
      return;
    }

    if (user.status === 'SUSPENDED') {
      sendError(res, 'Your account has been suspended. Please contact support.', 403);
      return;
    }

    req.user = {
      id: user.id,
      phone: user.phone,
      email: user.email,
      role: user.role,
      status: user.status,
      providerProfileId: user.providerProfile?.id,
    };

    next();
  } catch (error) {
    sendError(res, 'Unauthorized: Invalid or expired token', 401);
    return;
  }
};

export const optionalAuthenticate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next();
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = verifyAccessToken(token);
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: { providerProfile: { select: { id: true } } },
    });

    if (user && user.status !== 'SUSPENDED') {
      req.user = {
        id: user.id,
        phone: user.phone,
        email: user.email,
        role: user.role,
        status: user.status,
        providerProfileId: user.providerProfile?.id,
      };
    }
  } catch (err) {
    // Ignore invalid optional tokens
  }

  next();
};

