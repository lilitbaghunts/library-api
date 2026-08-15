import request from 'supertest';
import app from '../src/app';
import { createTestBook } from './helpers/book';
import { pool } from '../src/config/database';

describe('Borrowing API', () => {
    it('should borrow an available book', async () => {
        const bookId = await createTestBook();

        const response = await request(app).post(`/books/${bookId}/borrow`);

        expect(response.status).toBe(200);

        const bookResult = await pool.query(
            'SELECT available FROM books WHERE id = $1',
            [bookId]
        );
        expect(bookResult.rows[0].available).toBe(false);

        const borrowingResult = await pool.query(
            'SELECT book_id, returned_at FROM borrowings WHERE book_id = $1',
            [bookId]
        );

        expect(borrowingResult.rows).toHaveLength(1);
        expect(borrowingResult.rows[0].book_id).toBe(bookId);
        expect(borrowingResult.rows[0].returned_at).toBe(null);
    });

    it('should return 409 if the book is already borrowed', async () => {
        const bookId = await createTestBook();

        // Borrow the book first
        const borrowResponse = await request(app).post(
            `/books/${bookId}/borrow`
        );
        expect(borrowResponse.status).toBe(200);

        // Try to borrow the same book again
        const response = await request(app).post(`/books/${bookId}/borrow`);
        expect(response.status).toBe(409);
        expect(response.body.message).toBe('Book is already borrowed');
    });

    it('should return 404 if the book does not exist', async () => {
        const response = await request(app).post('/books/9999/borrow');

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Book not found');
    });

    it('should return a borrowed book', async () => {
        const bookId = await createTestBook();

        // Borrow the book first
        const borrowResponse = await request(app).post(
            `/books/${bookId}/borrow`
        );

        expect(borrowResponse.status).toBe(200);

        const response = await request(app).post(`/books/${bookId}/return`);
        expect(response.status).toBe(200);
        expect(response.body.id).toBe(bookId);

        const bookResult = await pool.query(
            'SELECT available FROM books WHERE id = $1',
            [bookId]
        );
        expect(bookResult.rows[0].available).toBe(true);

        const borrowingResult = await pool.query(
            'SELECT returned_at FROM    borrowings WHERE book_id = $1',
            [bookId]
        );

        expect(borrowingResult.rows).toHaveLength(1);
        expect(borrowingResult.rows[0].returned_at).not.toBeNull();
    });

    it('should return 409 if the book is not currently borrowed', async () => {
        const bookId = await createTestBook();

        const response = await request(app).post(`/books/${bookId}/return`);
        expect(response.status).toBe(409);
        expect(response.body.message).toBe('Book is not currently borrowed');
    });

    it('should return 404 if the book does not exist when returning', async () => {
        const response = await request(app).post('/books/9999/return');

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Book not found');
    });

    it('should return 400 when borrowing with an invalid book ID', async () => {
        const response = await request(app).post('/books/abc/borrow');

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('Invalid book id');
    });

    it('should return 400 when returning with an invalid book ID', async () => {
        const response = await request(app).post('/books/abc/return');

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('Invalid book id');
    });
});
