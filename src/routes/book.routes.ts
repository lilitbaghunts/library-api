import { Router } from 'express';
import {
    getAllBooks,
    createBook,
    updateBook,
    getOneBook,
    deleteBook
} from '../controllers/book.controller';
import { borrowBook, returnBook } from '../controllers/borrowing.controller';
import { validate } from '../middleware/validate.middleware';
import {
    createBookSchema,
    updateBookSchema
} from '../validators/book.validator';

const router = Router();

router.get('/', getAllBooks);

router.get('/:id', getOneBook);

router.post('/', validate(createBookSchema), createBook);

router.patch('/:id', validate(updateBookSchema), updateBook);

router.delete('/:id', deleteBook);

router.post('/:id/borrow', borrowBook);

router.post('/:id/return', returnBook);

export default router;
