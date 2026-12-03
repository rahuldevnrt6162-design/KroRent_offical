import { Router } from 'express';
import { favouritesController } from './favourites.controller';
import { authenticate } from '../../middlewares/auth.middleware';

const router = Router();

router.post('/toggle', authenticate, favouritesController.toggle);
router.get('/my', authenticate, favouritesController.getMyFavourites);

export default router;

