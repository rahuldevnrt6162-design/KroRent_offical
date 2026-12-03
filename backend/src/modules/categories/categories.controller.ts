import { Request, Response } from 'express';
import prisma from '../../config/database';
import { sendSuccess, sendError } from '../../utils/response';

export class CategoriesController {
  async getAll(req: Request, res: Response) {
    try {
      const categories = await prisma.category.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: 'asc' },
        include: {
          _count: {
            select: { listings: { where: { status: 'ACTIVE' } } },
          },
        },
      });

      const formatted = categories.map((cat) => ({
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        type: cat.type,
        description: cat.description,
        icon: cat.icon,
        bannerImage: cat.bannerImage,
        listingCount: cat._count.listings,
      }));

      sendSuccess(res, 'Categories retrieved successfully', formatted);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async getBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const category = await prisma.category.findFirst({
        where: {
          OR: [{ slug }, { id: slug }],
        },
        include: {
          listings: {
            where: { status: 'ACTIVE' },
            include: {
              images: true,
              provider: {
                include: { user: { select: { profile: true } } },
              },
            },
          },
        },
      });

      if (!category) {
        sendError(res, 'Category not found', 404);
        return;
      }

      sendSuccess(res, 'Category details retrieved successfully', category);
    } catch (err: any) {
      sendError(res, err.message, 500);
    }
  }

  async create(req: Request, res: Response) {
    try {
      const { name, slug, type, description, icon, bannerImage, sortOrder } = req.body;
      const category = await prisma.category.create({
        data: {
          name,
          slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          type,
          description,
          icon,
          bannerImage,
          sortOrder: sortOrder || 0,
        },
      });
      sendSuccess(res, 'Category created successfully', category, 201);
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updated = await prisma.category.update({
        where: { id },
        data: req.body,
      });
      sendSuccess(res, 'Category updated successfully', updated);
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await prisma.category.update({
        where: { id },
        data: { isActive: false },
      });
      sendSuccess(res, 'Category deactivated successfully');
    } catch (err: any) {
      sendError(res, err.message, 400);
    }
  }
}

export const categoriesController = new CategoriesController();

