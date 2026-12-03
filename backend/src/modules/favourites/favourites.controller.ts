import { Request, Response } from 'express';
import prisma from '../../config/database';
import { sendSuccess, sendError } from '../../utils/response';

export class FavouritesController {
  async toggle(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const { listingId } = req.body;
      const userId = req.user.id;

      const existing = await prisma.favourite.findUnique({
        where: { userId_listingId: { userId, listingId } },
      });

      if (existing) {
        await prisma.favourite.delete({
          where: { id: existing.id },
        });
        sendSuccess(res, 'Removed from favourites', { isFavourite: false });
      } else {
        await prisma.favourite.create({
          data: { userId, listingId },
        });
        sendSuccess(res, 'Added to favourites', { isFavourite: true });
      }
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getMyFavourites(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const favourites = await prisma.favourite.findMany({
        where: { userId: req.user.id },
        include: {
          listing: {
            include: {
              category: true,
              images: true,
              provider: { select: { businessName: true } },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      });

      sendSuccess(res, 'Favourites fetched successfully', favourites);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }
}

export const favouritesController = new FavouritesController();

