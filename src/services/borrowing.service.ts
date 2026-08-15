import * as repository from '../repositories/borrowing.repository';
import { Book } from '../types/book';
import { AppError } from '../errors/AppError';

export async function borrowBook(id: number): Promise<Book> {
    return repository.borrowBook(id);
}

export async function returnBook(id: number): Promise<Book> {
    return repository.returnBook(id);
}
