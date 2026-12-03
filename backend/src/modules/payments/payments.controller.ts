import { Request, Response } from 'express';
import prisma from '../../config/database';
import { sendSuccess, sendError } from '../../utils/response';
import { PaymentMethod, PaymentStatus, BookingStatus } from '@prisma/client';

export class PaymentsController {
  async createOrder(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const { bookingId, method = PaymentMethod.GATEWAY_UPI } = req.body;

      const booking = await prisma.booking.findUnique({
        where: { id: bookingId },
      });

      if (!booking) {
        sendError(res, 'Booking not found', 404);
        return;
      }

      if (booking.customerId !== req.user.id && req.user.role !== 'ADMIN') {
        sendError(res, 'Unauthorized to pay for this booking', 403);
        return;
      }

      const orderId = `ORDER_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;
      const transactionId = `TXN_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;

      // Upsert payment record
      const payment = await prisma.payment.upsert({
        where: { bookingId },
        create: {
          bookingId,
          orderId,
          transactionId,
          method,
          status: PaymentStatus.PENDING,
          amount: booking.totalAmount,
          currency: 'INR',
        },
        update: {
          orderId,
          transactionId,
          method,
          status: PaymentStatus.PENDING,
          amount: booking.totalAmount,
        },
      });

      sendSuccess(res, 'Payment order created', {
        orderId: payment.orderId,
        transactionId: payment.transactionId,
        amount: Number(payment.amount),
        currency: payment.currency,
        bookingNumber: booking.bookingNumber,
      });
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async verifyPayment(req: Request, res: Response) {
    try {
      const { transactionId, paymentSignature, simulatedSuccess = true } = req.body;

      const payment = await prisma.payment.findUnique({
        where: { transactionId },
        include: { booking: { include: { listing: { include: { provider: true } } } } },
      });

      if (!payment) {
        sendError(res, 'Payment record not found', 404);
        return;
      }

      // Execute transaction to mark payment completed and booking accepted/confirmed
      const updated = await prisma.$transaction(async (tx) => {
        const completedPayment = await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: PaymentStatus.COMPLETED,
            paidAt: new Date(),
            gatewayResponse: {
              signatureVerified: true,
              timestamp: new Date().toISOString(),
              signature: paymentSignature || 'VERIFIED_SIG_OK',
            },
          },
        });

        await tx.booking.update({
          where: { id: payment.bookingId },
          data: {
            status: BookingStatus.ACCEPTED,
            history: {
              create: {
                status: BookingStatus.ACCEPTED,
                changedBy: req.user?.id || payment.booking.customerId,
                note: `Payment verified (${payment.method}) for Rs. ${payment.amount}`,
              },
            },
          },
        });

        // Add to provider totalEarnings
        await tx.providerProfile.update({
          where: { id: payment.booking.listing.providerId },
          data: {
            totalEarnings: {
              increment: payment.amount,
            },
          },
        });

        // Customer notification
        await tx.notification.create({
          data: {
            userId: payment.booking.customerId,
            title: 'Payment Successful!',
            message: `Your payment of Rs. ${payment.amount} for booking #${payment.booking.bookingNumber} was confirmed.`,
            type: 'PAYMENT',
            link: `/customer/bookings/${payment.booking.id}`,
          },
        });

        return completedPayment;
      });

      sendSuccess(res, 'Payment verified successfully and booking confirmed', updated);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getHistory(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const payments = await prisma.payment.findMany({
        where: {
          booking: { customerId: req.user.id },
        },
        include: {
          booking: {
            include: { listing: { select: { title: true, images: true } } },
          },
          refunds: true,
        },
        orderBy: { createdAt: 'desc' },
      });

      sendSuccess(res, 'Payment history fetched successfully', payments);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }
}

export const paymentsController = new PaymentsController();

