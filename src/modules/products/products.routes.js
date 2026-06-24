import { Router } from 'express';
import { getProductsController } from './products.controller.js';

const router = Router();

router.get('/', getProductsController);

export default router;
