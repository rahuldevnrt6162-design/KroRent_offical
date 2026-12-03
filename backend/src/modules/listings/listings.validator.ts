import { z } from 'zod';
import { PricingType } from '@prisma/client';

export const createListingSchema = z.object({
  body: z.object({
    categoryId: z.string().min(1, 'Category is required'),
    title: z.string().min(5, 'Title must be at least 5 characters'),
    description: z.string().min(20, 'Description must be at least 20 characters'),
    pricingType: z.enum([PricingType.HOURLY, PricingType.DAILY, PricingType.WEEKLY, PricingType.MONTHLY, PricingType.FIXED]).default(PricingType.DAILY),
    basePrice: z.number().positive('Price must be greater than 0'),
    securityDeposit: z.number().min(0).default(0),
    serviceArea: z.string().optional(),
    city: z.string().min(2, 'City is required'),
    address: z.string().optional(),
    attributes: z.record(z.any()).optional(),
    images: z.array(z.object({
      url: z.string().url('Invalid image URL'),
      isPrimary: z.boolean().optional(),
    })).min(1, 'At least one image is required'),
  }),
});

