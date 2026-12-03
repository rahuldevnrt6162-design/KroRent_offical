import { Router } from 'express';
import { reviewsController } from './reviews.controller';
import { authenticate } from '../../middlewares/auth.middleware';

const router = Router();

router.post('/', authenticate, reviewsController.create);
router.get('/listing/:listingId', reviewsController.getListingReviews);
router.put('/:id/reply', authenticate, reviewsController.reply);

export default router;

