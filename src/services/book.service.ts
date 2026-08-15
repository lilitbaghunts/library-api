import { Book } from '../types/book';
import { CreateBookDTO } from '../dto/create-book.dto';
import { UpdateBookDTO } from '../dto/update-book.dto';
import { AppError } from '../errors/AppError';
import * as repository from '../repositories/book.repository';

export async function getBooks(): Promise<Book[]> {
    return repository.findAll();
}

export async function addBook(data: CreateBookDTO): Promise<Book> {
    return repository.create(data);
}

export async function getBookById(id: number): Promise<Book | null> {
    const book = await repository.findById(id);
    if (!book) {
        throw new AppError(404, 'Book not found');
    }
    return book;
}

export async function updateBook(
    id: number,
    data: UpdateBookDTO
): Promise<Book> {
    const book = await repository.findById(id);
    if (!book) {
        throw new AppError(404, 'Book not found');
    }
    return repository.update(id, data);
}

export async function deleteBook(id: number) {
    const book = await repository.findById(id);
    if (!book) {
        throw new AppError(404, 'Book not found');
    }
    return repository.remove(id);
}
