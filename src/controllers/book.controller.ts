import { NextFunction, Request, Response } from 'express';
import * as BookService from '../services/book.service';
import { parseId } from '../utils/parseId';
import { BookParams } from '../types/book';

export async function getAllBooks(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const books = await BookService.getBooks();

        res.json(books);
    } catch (error) {
        next(error);
    }
}

export async function createBook(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const newBook = await BookService.addBook(req.body);
        res.status(201).json(newBook);
    } catch (error) {
        next(error);
    }
}

export async function getOneBook(
    req: Request<BookParams>,
    res: Response,
    next: NextFunction
) {
    try {
        const id = parseId(req.params.id);

        const book = await BookService.getBookById(id);

        res.json(book);
    } catch (error) {
        next(error);
    }
}

export async function updateBook(
    req: Request<BookParams>,
    res: Response,
    next: NextFunction
) {
    try {
        const id = parseId(req.params.id);

        const updatedBook = await BookService.updateBook(id, req.body);

        res.json(updatedBook);
    } catch (error) {
        next(error);
    }
}

export async function deleteBook(
    req: Request<BookParams>,
    res: Response,
    next: NextFunction
) {
    try {
        const id = parseId(req.params.id);

        await BookService.deleteBook(id);

        res.status(204).send();
    } catch (error) {
        next(error);
    }
}
