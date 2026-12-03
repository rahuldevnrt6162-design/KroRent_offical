import { Request, Response } from 'express';
import prisma from '../../config/database';
import { sendSuccess, sendError } from '../../utils/response';

export class UsersController {
  async getProfile(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const user = await prisma.user.findUnique({
        where: { id: req.user.id },
        include: {
          profile: true,
          providerProfile: true,
          addresses: true,
        },
      });

      if (!user) {
        sendError(res, 'User not found', 404);
        return;
      }

      const { password, ...safeUser } = user;
      sendSuccess(res, 'Profile retrieved', safeUser);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async updateProfile(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const { firstName, lastName, avatar, bio, city, state, pincode } = req.body;

      const profile = await prisma.userProfile.upsert({
        where: { userId: req.user.id },
        create: {
          userId: req.user.id,
          firstName,
          lastName,
          avatar,
          bio,
          city,
          state,
          pincode,
        },
        update: {
          firstName,
          lastName,
          avatar,
          bio,
          city,
          state,
          pincode,
        },
      });

      sendSuccess(res, 'Profile updated successfully', profile);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getAddresses(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const addresses = await prisma.address.findMany({
        where: { userId: req.user.id },
      });

      sendSuccess(res, 'Addresses fetched', addresses);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async addAddress(req: Request, res: Response) {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401);
        return;
      }

      const { label, street, city, state, pincode, isDefault } = req.body;

      if (isDefault) {
        await prisma.address.updateMany({
          where: { userId: req.user.id },
          data: { isDefault: false },
        });
      }

      const address = await prisma.address.create({
        data: {
          userId: req.user.id,
          label: label || 'Home',
          street,
          city,
          state,
          pincode,
          isDefault: !!isDefault,
        },
      });

      sendSuccess(res, 'Address saved successfully', address, 201);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async deleteAddress(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await prisma.address.delete({ where: { id } });
      sendSuccess(res, 'Address removed');
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }
}

export const usersController = new UsersController();

