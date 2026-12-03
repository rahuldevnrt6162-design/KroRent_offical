import { Request, Response } from 'express';
import prisma from '../../config/database';
import { sendSuccess, sendError } from '../../utils/response';
import { ListingStatus } from '@prisma/client';

export class ListingsController {
  async getAll(req: Request, res: Response) {
    try {
      const {
        search,
        category,
        city,
        minPrice,
        maxPrice,
        pricingType,
        featured,
        page = '1',
        limit = '12',
        sort = 'createdAt_desc',
      } = req.query;

      const pageNum = parseInt(page as string, 10) || 1;
      const limitNum = parseInt(limit as string, 10) || 12;
      const skip = (pageNum - 1) * limitNum;

      const where: any = {
        status: ListingStatus.ACTIVE,
      };

      if (search) {
        where.OR = [
          { title: { contains: search as string, mode: 'insensitive' } },
          { description: { contains: search as string, mode: 'insensitive' } },
          { city: { contains: search as string, mode: 'insensitive' } },
        ];
      }

      if (category) {
        where.category = {
          OR: [
            { slug: category as string },
            { id: category as string },
          ],
        };
      }

      if (city) {
        where.city = { contains: city as string, mode: 'insensitive' };
      }

      if (featured === 'true') {
        where.featured = true;
      }

      if (pricingType) {
        where.pricingType = pricingType;
      }

      if (minPrice || maxPrice) {
        where.basePrice = {};
        if (minPrice) where.basePrice.gte = parseFloat(minPrice as string);
        if (maxPrice) where.basePrice.lte = parseFloat(maxPrice as string);
      }

      let orderBy: any = { createdAt: 'desc' };
      if (sort === 'price_asc') orderBy = { basePrice: 'asc' };
      if (sort === 'price_desc') orderBy = { basePrice: 'desc' };
      if (sort === 'rating_desc') orderBy = { ratingAverage: 'desc' };

      const [total, listings] = await Promise.all([
        prisma.listing.count({ where }),
        prisma.listing.findMany({
          where,
          skip,
          take: limitNum,
          orderBy,
          include: {
            category: { select: { id: true, name: true, slug: true, type: true } },
            images: { orderBy: { sortOrder: 'asc' } },
            provider: {
              select: {
                id: true,
                businessName: true,
                ratingAverage: true,
                user: {
                  select: {
                    profile: { select: { firstName: true, lastName: true, avatar: true } },
                  },
                },
              },
            },
          },
        }),
      ]);

      sendSuccess(res, 'Listings fetched successfully', listings, 200, {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      });
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getBySlugOrId(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const listing = await prisma.listing.findFirst({
        where: {
          OR: [{ id }, { slug: id }],
        },
        include: {
          category: true,
          images: { orderBy: { sortOrder: 'asc' } },
          provider: {
            include: {
              user: {
                select: {
                  phone: true,
                  profile: true,
                },
              },
            },
          },
          reviews: {
            include: {
              user: {
                select: { profile: true },
              },
            },
            orderBy: { createdAt: 'desc' },
            take: 10,
          },
        },
      });

      if (!listing) {
        sendError(res, 'Listing not found', 404);
        return;
      }

      sendSuccess(res, 'Listing details retrieved', listing);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async create(req: Request, res: Response) {
    try {
      if (!req.user || !req.user.providerProfileId) {
        sendError(res, 'Only verified providers can create listings', 403);
        return;
      }

      const {
        categoryId,
        title,
        description,
        pricingType,
        basePrice,
        securityDeposit,
        serviceArea,
        city,
        address,
        attributes,
        images,
      } = req.body;

      // generate slug
      const baseSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 50);
      const uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-6)}`;

      const listing = await prisma.listing.create({
        data: {
          providerId: req.user.providerProfileId,
          categoryId,
          title,
          slug: uniqueSlug,
          description,
          pricingType,
          basePrice,
          securityDeposit: securityDeposit || 0,
          status: ListingStatus.ACTIVE, // active directly for ease or pending
          serviceArea,
          city,
          address,
          attributes: attributes || {},
          images: {
            create: images.map((img: any, idx: number) => ({
              url: img.url,
              isPrimary: img.isPrimary || idx === 0,
              sortOrder: idx,
            })),
          },
        },
        include: {
          category: true,
          images: true,
        },
      });

      sendSuccess(res, 'Listing created successfully', listing, 201);
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }

  async getMyListings(req: Request, res: Response) {
    try {
      if (!req.user || !req.user.providerProfileId) {
        sendError(res, 'Provider profile required', 403);
        return;
      }

      const listings = await prisma.listing.findMany({
        where: { providerId: req.user.providerProfileId },
        include: {
          category: true,
          images: true,
          _count: { select: { bookings: true, reviews: true } },
        },
        orderBy: { createdAt: 'desc' },
      });

      sendSuccess(res, 'Provider listings fetched successfully', listings);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const listing = await prisma.listing.findUnique({ where: { id } });

      if (!listing) {
        sendError(res, 'Listing not found', 404);
        return;
      }

      // Check ownership or admin
      if (req.user?.role !== 'ADMIN' && listing.providerId !== req.user?.providerProfileId) {
        sendError(res, 'Not authorized to edit this listing', 403);
        return;
      }

      const { images, ...data } = req.body;

      const updated = await prisma.listing.update({
        where: { id },
        data: {
          ...data,
          ...(images
            ? {
                images: {
                  deleteMany: {},
                  create: images.map((img: any, idx: number) => ({
                    url: img.url,
                    isPrimary: img.isPrimary || idx === 0,
                    sortOrder: idx,
                  })),
                },
              }
            : {}),
        },
        include: { category: true, images: true },
      });

      sendSuccess(res, 'Listing updated successfully', updated);
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const listing = await prisma.listing.findUnique({ where: { id } });

      if (!listing) {
        sendError(res, 'Listing not found', 404);
        return;
      }

      if (req.user?.role !== 'ADMIN' && listing.providerId !== req.user?.providerProfileId) {
        sendError(res, 'Not authorized to delete this listing', 403);
        return;
      }

      await prisma.listing.update({
        where: { id },
        data: { status: ListingStatus.INACTIVE },
      });

      sendSuccess(res, 'Listing archived/deactivated successfully');
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }
}

export const listingsController = new ListingsController();

