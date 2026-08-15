import { Request, Response, NextFunction } from 'express';
import * as BorrowingService from '../services/borrowing.service';
import { parseId } from '../utils/parseId';
import { BookParams } from '../types/book';

export async function borrowBook(
    req: Request<BookParams>,
    res: Response,
    next: NextFunction
) {
    try {
        const id = parseId(req.params.id);

        const borrowedBook = await BorrowingService.borrowBook(id);

        res.json(borrowedBook);
    } catch (error) {
        next(error);
    }
}

export async function returnBook(
    req: Request<BookParams>,
    res: Response,
    next: NextFunction
) {
    try {
        const id = parseId(req.params.id);

        const returnedBook = await BorrowingService.returnBook(id);

        res.json(returnedBook);
    } catch (error) {
        next(error);
    }
}
