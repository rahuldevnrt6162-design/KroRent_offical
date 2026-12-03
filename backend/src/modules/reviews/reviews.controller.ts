import { Request, Response } from 'express';
import prisma from '../../config/database';
import { sendSuccess, sendError } from '../../utils/response';

export class ReviewsController {
  async create(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const { bookingId, rating, comment } = req.body;

      if (!rating || rating < 1 || rating > 5) {
        sendError(res, 'Rating must be an integer between 1 and 5', 400);
        return;
      }

      const booking = await prisma.booking.findUnique({
        where: { id: bookingId },
        include: { review: true },
      });

      if (!booking) {
        sendError(res, 'Booking not found', 404);
        return;
      }

      if (booking.customerId !== req.user.id) {
        sendError(res, 'Only the customer who booked can leave a review', 403);
        return;
      }

      if (booking.review) {
        sendError(res, 'You have already reviewed this booking', 400);
        return;
      }

      const review = await prisma.$transaction(async (tx) => {
        const newReview = await tx.review.create({
          data: {
            bookingId,
            listingId: booking.listingId,
            userId: req.user!.id,
            rating: Math.round(rating),
            comment,
          },
          include: {
            user: { select: { profile: true } },
          },
        });

        // Recalculate listing rating
        const allReviews = await tx.review.findMany({
          where: { listingId: booking.listingId },
          select: { rating: true },
        });

        const count = allReviews.length;
        const avg = allReviews.reduce((acc, r) => acc + r.rating, 0) / count;

        await tx.listing.update({
          where: { id: booking.listingId },
          data: {
            ratingAverage: parseFloat(avg.toFixed(1)),
            ratingCount: count,
          },
        });

        return newReview;
      });

      sendSuccess(res, 'Review submitted successfully', review, 201);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getListingReviews(req: Request, res: Response) {
    try {
      const { listingId } = req.params;
      const reviews = await prisma.review.findMany({
        where: { listingId },
        include: {
          user: { select: { profile: true } },
        },
        orderBy: { createdAt: 'desc' },
      });

      sendSuccess(res, 'Reviews fetched successfully', reviews);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async reply(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { response } = req.body;

      const updated = await prisma.review.update({
        where: { id },
        data: { response },
      });

      sendSuccess(res, 'Provider response added', updated);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }
}

export const reviewsController = new ReviewsController();

