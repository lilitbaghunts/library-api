import { Book } from '../types/book';

const books: Book[] = [];

export function getBooks(): Book[] {
    return books;
}

export function addBook(book: Book): Book {
    books.push(book);
    return book;
}
