import { Request, Response } from 'express';
import prisma from '../../config/database';
import { sendSuccess, sendError } from '../../utils/response';
import { KycStatus, PayoutStatus } from '@prisma/client';

export class ProvidersController {
  async getDashboard(req: Request, res: Response) {
    try {
      if (!req.user || !req.user.providerProfileId) {
        sendError(res, 'Provider profile required', 403);
        return;
      }

      const providerId = req.user.providerProfileId;

      const [provider, totalListings, totalBookings, pendingRequests, recentBookings] = await Promise.all([
        prisma.providerProfile.findUnique({
          where: { id: providerId },
          include: { user: { select: { profile: true, phone: true, email: true } } },
        }),
        prisma.listing.count({ where: { providerId, status: 'ACTIVE' } }),
        prisma.booking.count({ where: { listing: { providerId } } }),
        prisma.booking.count({ where: { listing: { providerId }, status: 'PENDING' } }),
        prisma.booking.findMany({
          where: { listing: { providerId } },
          include: {
            customer: { select: { profile: true, phone: true } },
            listing: { select: { title: true, images: true } },
            payment: true,
          },
          orderBy: { createdAt: 'desc' },
          take: 5,
        }),
      ]);

      if (!provider) {
        sendError(res, 'Provider profile not found', 404);
        return;
      }

      sendSuccess(res, 'Provider dashboard statistics retrieved', {
        provider,
        stats: {
          totalEarnings: Number(provider.totalEarnings),
          totalListings,
          totalBookings,
          pendingRequests,
          ratingAverage: provider.ratingAverage,
          ratingCount: provider.ratingCount,
          kycStatus: provider.kycStatus,
        },
        recentBookings,
      });
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getPayouts(req: Request, res: Response) {
    try {
      if (!req.user?.providerProfileId) {
        sendError(res, 'Provider profile required', 403);
        return;
      }

      const payouts = await prisma.providerPayout.findMany({
        where: { providerId: req.user.providerProfileId },
        orderBy: { createdAt: 'desc' },
      });

      sendSuccess(res, 'Payouts retrieved successfully', payouts);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async requestPayout(req: Request, res: Response) {
    try {
      if (!req.user?.providerProfileId) {
        sendError(res, 'Provider profile required', 403);
        return;
      }

      const { amount, bankAccountNumber, ifscCode, upiId } = req.body;
      const numAmount = parseFloat(amount);

      if (isNaN(numAmount) || numAmount < 500) {
        sendError(res, 'Minimum payout request amount is Rs. 500', 400);
        return;
      }

      const provider = await prisma.providerProfile.findUnique({
        where: { id: req.user.providerProfileId },
      });

      if (!provider || Number(provider.totalEarnings) < numAmount) {
        sendError(res, 'Insufficient earnings balance for payout', 400);
        return;
      }

      const payoutNumber = `PAYOUT-${Date.now()}`;
      const payout = await prisma.providerPayout.create({
        data: {
          payoutNumber,
          providerId: req.user.providerProfileId,
          amount: numAmount,
          status: PayoutStatus.REQUESTED,
          bankAccountNumber,
          ifscCode,
          upiId,
        },
      });

      sendSuccess(res, 'Payout requested successfully', payout, 201);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async submitKyc(req: Request, res: Response) {
    try {
      if (!req.user?.providerProfileId) {
        sendError(res, 'Provider profile required', 403);
        return;
      }

      const { documentType, documentNumber, fileUrl } = req.body;

      const doc = await prisma.kycDocument.create({
        data: {
          providerId: req.user.providerProfileId,
          documentType,
          documentNumber,
          fileUrl,
          status: KycStatus.PENDING,
        },
      });

      await prisma.providerProfile.update({
        where: { id: req.user.providerProfileId },
        data: { kycStatus: KycStatus.PENDING },
      });

      sendSuccess(res, 'KYC document submitted for verification', doc, 201);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }
}

export const providersController = new ProvidersController();

