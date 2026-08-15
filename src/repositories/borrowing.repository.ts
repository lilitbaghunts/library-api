import { pool } from '../config/database';
import { Book } from '../types/book';
import { AppError } from '../errors/AppError';

export async function borrowBook(bookId: number): Promise<Book> {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        const result = await client.query(
            ` SELECT * 
              FROM books
              WHERE id = $1 
              FOR UPDATE
            `,
            [bookId]
        );
        const book = result.rows[0];
        if (!book) {
            throw new AppError(404, 'Book not found');
        }
        if (!book.available) {
            throw new AppError(409, 'Book is already borrowed');
        }

        await client.query(
            `
            INSERT INTO borrowings (book_id)
            VALUES ($1)
            RETURNING *
        `,
            [bookId]
        );

        const updateResult = await client.query(
            `
            UPDATE books
            SET available = false
            WHERE id = $1
            RETURNING *
        `,
            [bookId]
        );

        await client.query('COMMIT');
        return updateResult.rows[0];
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
}

export async function returnBook(bookId: number): Promise<Book> {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        const result = await client.query(
            ` SELECT * 
              FROM books
              WHERE id = $1 
              FOR UPDATE
            `,
            [bookId]
        );
        const book = result.rows[0];
        if (!book) {
            throw new AppError(404, 'Book not found');
        }

        const borrowingResult = await client.query(
            `
            SELECT *
            FROM borrowings
            WHERE book_id = $1 
                AND returned_at IS NULL
            FOR UPDATE
            `,
            [bookId]
        );

        const borrowing = borrowingResult.rows[0];
        if (!borrowing) {
            throw new AppError(409, 'Book is not currently borrowed');
        }

        await client.query(
            `UPDATE borrowings
            SET returned_at = NOW()
            WHERE id = $1
            `,
            [borrowing.id]
        );

        const bookResult = await client.query(
            `UPDATE books
            SET available = true
            WHERE id = $1
            RETURNING *
        `,
            [bookId]
        );

        await client.query('COMMIT');

        return bookResult.rows[0];
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
}
