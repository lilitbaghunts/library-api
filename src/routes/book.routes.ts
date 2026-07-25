import { Router } from 'express';
import { getAllBooks, create } from '../controllers/book.controller';

const router = Router();

router.get('/', getAllBooks);

router.post('/', create);

export default router;
