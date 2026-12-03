import { Request, Response } from 'express';
import prisma from '../../config/database';
import { sendSuccess, sendError } from '../../utils/response';
import { BookingStatus } from '@prisma/client';

export class BookingsController {
  async create(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const {
        listingId,
        startDate,
        endDate,
        totalDaysHours = 1,
        serviceAddress,
        notes,
        couponCode,
      } = req.body;

      const listing = await prisma.listing.findUnique({
        where: { id: listingId },
        include: { provider: true },
      });

      if (!listing || listing.status !== 'ACTIVE') {
        sendError(res, 'Listing not available for booking', 400);
        return;
      }

      const start = new Date(startDate);
      const end = new Date(endDate);

      if (start >= end) {
        sendError(res, 'End date must be after start date', 400);
        return;
      }

      // Check date conflicts for same listing
      const conflict = await prisma.booking.findFirst({
        where: {
          listingId,
          status: { in: [BookingStatus.ACCEPTED, BookingStatus.IN_PROGRESS] },
          OR: [
            {
              startDate: { lte: end },
              endDate: { gte: start },
            },
          ],
        },
      });

      if (conflict) {
        sendError(res, 'This listing is already booked for the selected dates. Please choose different dates.', 409);
        return;
      }

      // Calculate amounts
      const unitPrice = Number(listing.basePrice);
      const units = Math.max(1, Number(totalDaysHours));
      const baseAmount = unitPrice * units;
      const depositAmount = Number(listing.securityDeposit || 0);

      let discountAmount = 0;
      if (couponCode) {
        const coupon = await prisma.coupon.findUnique({
          where: { code: couponCode },
        });

        if (coupon && coupon.isActive && new Date() <= coupon.validUntil && baseAmount >= Number(coupon.minBookingAmount)) {
          if (coupon.discountType === 'PERCENTAGE') {
            discountAmount = (baseAmount * Number(coupon.discountValue)) / 100;
            if (coupon.maxDiscount && discountAmount > Number(coupon.maxDiscount)) {
              discountAmount = Number(coupon.maxDiscount);
            }
          } else {
            discountAmount = Number(coupon.discountValue);
          }
          await prisma.coupon.update({
            where: { id: coupon.id },
            data: { timesUsed: { increment: 1 } },
          });
        }
      }

      const totalAmount = Math.max(0, baseAmount + depositAmount - discountAmount);
      const bookingNumber = `KR-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

      // Execute transaction to create booking, initial status history, and notification
      const booking = await prisma.$transaction(async (tx) => {
        const newBooking = await tx.booking.create({
          data: {
            bookingNumber,
            customerId: req.user!.id,
            listingId,
            startDate: start,
            endDate: end,
            totalDaysHours: units,
            baseAmount,
            depositAmount,
            discountAmount,
            totalAmount,
            status: BookingStatus.PENDING,
            serviceAddress: serviceAddress || '',
            notes: notes || '',
            history: {
              create: {
                status: BookingStatus.PENDING,
                changedBy: req.user!.id,
                note: 'Booking request created by customer',
              },
            },
          },
          include: {
            listing: { include: { images: true, category: true } },
            customer: { select: { profile: true, phone: true, email: true } },
          },
        });

        // Notify provider
        await tx.notification.create({
          data: {
            userId: listing.provider.userId,
            title: 'New Booking Request!',
            message: `You have received a new booking request #${bookingNumber} for ${listing.title}.`,
            type: 'BOOKING',
            link: `/provider/bookings/${newBooking.id}`,
          },
        });

        return newBooking;
      });

      sendSuccess(res, 'Booking created successfully', booking, 201);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getMyBookings(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const bookings = await prisma.booking.findMany({
        where: { customerId: req.user.id },
        include: {
          listing: {
            include: {
              category: true,
              images: true,
              provider: { select: { businessName: true, user: { select: { phone: true, profile: true } } } },
            },
          },
          payment: true,
          review: true,
        },
        orderBy: { createdAt: 'desc' },
      });

      sendSuccess(res, 'User bookings retrieved successfully', bookings);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const booking = await prisma.booking.findUnique({
        where: { id },
        include: {
          listing: {
            include: {
              category: true,
              images: true,
              provider: {
                include: {
                  user: { select: { phone: true, email: true, profile: true } },
                },
              },
            },
          },
          customer: {
            select: {
              phone: true,
              email: true,
              profile: true,
            },
          },
          history: { orderBy: { createdAt: 'asc' } },
          payment: true,
          review: true,
        },
      });

      if (!booking) {
        sendError(res, 'Booking not found', 404);
        return;
      }

      sendSuccess(res, 'Booking retrieved successfully', booking);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getProviderRequests(req: Request, res: Response) {
    try {
      if (!req.user || !req.user.providerProfileId) {
        sendError(res, 'Provider profile required', 403);
        return;
      }

      const requests = await prisma.booking.findMany({
        where: {
          listing: { providerId: req.user.providerProfileId },
        },
        include: {
          customer: { select: { phone: true, email: true, profile: true } },
          listing: { include: { images: true, category: true } },
          payment: true,
        },
        orderBy: { createdAt: 'desc' },
      });

      sendSuccess(res, 'Provider booking requests fetched successfully', requests);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async updateStatus(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const { id } = req.params;
      const { status, note, cancellationReason } = req.body;

      const booking = await prisma.booking.findUnique({
        where: { id },
        include: { listing: { include: { provider: true } } },
      });

      if (!booking) {
        sendError(res, 'Booking not found', 404);
        return;
      }

      // Check permission
      const isCustomer = booking.customerId === req.user.id;
      const isProvider = booking.listing.provider.userId === req.user.id;
      const isAdmin = req.user.role === 'ADMIN';

      if (!isCustomer && !isProvider && !isAdmin) {
        sendError(res, 'Unauthorized to update this booking', 403);
        return;
      }

      const updated = await prisma.$transaction(async (tx) => {
        const resBooking = await tx.booking.update({
          where: { id },
          data: {
            status,
            cancellationReason: cancellationReason || booking.cancellationReason,
            history: {
              create: {
                status,
                changedBy: req.user!.id,
                note: note || `Status updated to ${status}`,
              },
            },
          },
          include: { history: true },
        });

        // Notify counterparty
        const recipientUserId = isCustomer ? booking.listing.provider.userId : booking.customerId;
        await tx.notification.create({
          data: {
            userId: recipientUserId,
            title: `Booking #${booking.bookingNumber} Status Updated`,
            message: `Booking status changed to ${status}. ${note || ''}`,
            type: 'BOOKING',
            link: isCustomer ? `/provider/bookings/${id}` : `/customer/bookings/${id}`,
          },
        });

        return resBooking;
      });

      sendSuccess(res, 'Booking status updated successfully', updated);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }
}

export const bookingsController = new BookingsController();

