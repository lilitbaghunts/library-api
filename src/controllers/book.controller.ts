import { Request, Response } from 'express';
import { getBooks, addBook } from '../services/book.service';

export function getAllBooks(req: Request, res: Response) {
    const books = getBooks();

    res.json(books);
}

export function create(req: Request, res: Response) {
    const { id, title, author, year, available } = req.body;

    const newBook = addBook({ id, title, author, year, available });

    res.status(201).json(newBook);
}
