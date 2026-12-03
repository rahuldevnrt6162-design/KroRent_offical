import { Request, Response } from 'express';
import prisma from '../../config/database';
import { sendSuccess, sendError } from '../../utils/response';
import { KycStatus, ListingStatus, UserStatus } from '@prisma/client';

export class AdminController {
  async getDashboard(req: Request, res: Response) {
    try {
      const [
        totalUsers,
        totalProviders,
        totalListings,
        totalBookings,
        pendingKyc,
        paymentsSummary,
        recentBookings,
      ] = await Promise.all([
        prisma.user.count(),
        prisma.providerProfile.count(),
        prisma.listing.count(),
        prisma.booking.count(),
        prisma.providerProfile.count({ where: { kycStatus: KycStatus.PENDING } }),
        prisma.payment.aggregate({
          where: { status: 'COMPLETED' },
          _sum: { amount: true },
          _count: true,
        }),
        prisma.booking.findMany({
          take: 5,
          orderBy: { createdAt: 'desc' },
          include: {
            customer: { select: { phone: true, profile: true } },
            listing: { select: { title: true } },
            payment: true,
          },
        }),
      ]);

      sendSuccess(res, 'Admin stats loaded successfully', {
        totalUsers,
        totalProviders,
        totalListings,
        totalBookings,
        pendingKyc,
        grossVolume: Number(paymentsSummary._sum.amount || 0),
        totalSuccessfulPayments: paymentsSummary._count,
        recentBookings,
      });
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getUsers(req: Request, res: Response) {
    try {
      const users = await prisma.user.findMany({
        include: { profile: true, providerProfile: true, _count: { select: { bookings: true } } },
        orderBy: { createdAt: 'desc' },
      });
      sendSuccess(res, 'Users fetched', users);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async updateUserStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const updated = await prisma.user.update({
        where: { id },
        data: { status: status as UserStatus },
      });
      sendSuccess(res, 'User status updated', updated);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getProviders(req: Request, res: Response) {
    try {
      const providers = await prisma.providerProfile.findMany({
        include: {
          user: { include: { profile: true } },
          kycDocuments: true,
          _count: { select: { listings: true } },
        },
        orderBy: { createdAt: 'desc' },
      });
      sendSuccess(res, 'Providers fetched', providers);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async updateKycStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status, rejectionReason } = req.body;

      const provider = await prisma.providerProfile.update({
        where: { id },
        data: {
          kycStatus: status as KycStatus,
        },
        include: { user: true },
      });

      // Update documents
      await prisma.kycDocument.updateMany({
        where: { providerId: id },
        data: {
          status: status as KycStatus,
          rejectionReason: rejectionReason || null,
          verifiedAt: status === KycStatus.APPROVED ? new Date() : null,
        },
      });

      // Notify provider
      await prisma.notification.create({
        data: {
          userId: provider.userId,
          title: `KYC Verification ${status}`,
          message: status === KycStatus.APPROVED
            ? 'Congratulations! Your KYC documents have been approved.'
            : `Your KYC submission was rejected. Reason: ${rejectionReason || 'Incomplete documentation'}`,
          type: 'KYC',
          link: '/provider/profile',
        },
      });

      sendSuccess(res, 'Provider KYC status updated', provider);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getAllListings(req: Request, res: Response) {
    try {
      const listings = await prisma.listing.findMany({
        include: {
          category: true,
          images: true,
          provider: { include: { user: { select: { phone: true, profile: true } } } },
        },
        orderBy: { createdAt: 'desc' },
      });
      sendSuccess(res, 'All listings fetched for admin', listings);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async updateListingStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const updated = await prisma.listing.update({
        where: { id },
        data: { status: status as ListingStatus },
      });
      sendSuccess(res, 'Listing status updated', updated);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getAllBookings(req: Request, res: Response) {
    try {
      const bookings = await prisma.booking.findMany({
        include: {
          customer: { select: { phone: true, profile: true } },
          listing: { select: { title: true, basePrice: true } },
          payment: true,
        },
        orderBy: { createdAt: 'desc' },
      });
      sendSuccess(res, 'All bookings fetched for admin', bookings);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getCoupons(req: Request, res: Response) {
    try {
      const coupons = await prisma.coupon.findMany({ orderBy: { createdAt: 'desc' } });
      sendSuccess(res, 'Coupons fetched', coupons);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async createCoupon(req: Request, res: Response) {
    try {
      const { code, description, discountType, discountValue, minBookingAmount, maxDiscount, validUntil } = req.body;
      const coupon = await prisma.coupon.create({
        data: {
          code: code.toUpperCase().trim(),
          description,
          discountType: discountType || 'PERCENTAGE',
          discountValue: parseFloat(discountValue),
          minBookingAmount: parseFloat(minBookingAmount || 0),
          maxDiscount: maxDiscount ? parseFloat(maxDiscount) : null,
          validFrom: new Date(),
          validUntil: new Date(validUntil || Date.now() + 60 * 24 * 60 * 60 * 1000),
        },
      });
      sendSuccess(res, 'Coupon created', coupon, 201);
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }

  async getTickets(req: Request, res: Response) {
    try {
      const tickets = await prisma.supportTicket.findMany({
        include: { user: { select: { phone: true, profile: true } } },
        orderBy: { createdAt: 'desc' },
      });
      sendSuccess(res, 'Support tickets fetched', tickets);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async updateTicket(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status, adminNotes } = req.body;
      const ticket = await prisma.supportTicket.update({
        where: { id },
        data: { status, adminNotes },
      });
      sendSuccess(res, 'Ticket updated', ticket);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }
}

export const adminController = new AdminController();

