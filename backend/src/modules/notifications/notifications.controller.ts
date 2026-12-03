import { Request, Response } from 'express';
import prisma from '../../config/database';
import { sendSuccess, sendError } from '../../utils/response';

export class NotificationsController {
  async getAll(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const notifications = await prisma.notification.findMany({
        where: { userId: req.user.id },
        orderBy: { createdAt: 'desc' },
        take: 30,
      });

      sendSuccess(res, 'Notifications fetched successfully', notifications);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async markAsRead(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updated = await prisma.notification.update({
        where: { id },
        data: { isRead: true },
      });
      sendSuccess(res, 'Notification marked as read', updated);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async markAllAsRead(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      await prisma.notification.updateMany({
        where: { userId: req.user.id, isRead: false },
        data: { isRead: true },
      });

      sendSuccess(res, 'All notifications marked as read');
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }
}

export const notificationsController = new NotificationsController();

