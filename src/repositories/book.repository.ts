import { pool } from '../config/database';
import { Book } from '../types/book';
import { CreateBookDTO } from '../dto/create-book.dto';
import { UpdateBookDTO } from '../dto/update-book.dto';

export async function findAll(): Promise<Book[]> {
    const result = await pool.query('SELECT * FROM books');

    return result.rows;
}

export async function create(data: CreateBookDTO): Promise<Book> {
    const { title, author, year } = data;
    const result = await pool.query(
        'INSERT INTO books (title, author, year) VALUES ($1, $2, $3) RETURNING *',
        [title, author, year]
    );

    return result.rows[0];
}

export async function findById(id: number): Promise<Book | null> {
    const result = await pool.query(`SELECT * FROM books WHERE id = $1`, [id]);
    return result.rows[0] ?? null;
}

export async function remove(id: number): Promise<void> {
    await pool.query(`DELETE FROM books WHERE id = $1`, [id]);
}

export async function update(id: number, data: UpdateBookDTO): Promise<Book> {
    const { title, author, year } = data;
    const result = await pool.query(
        `UPDATE books SET 
            title = COALESCE($1, title), 
            author = COALESCE($2, author), 
            year = COALESCE($3, year) 
        WHERE id = $4 
        RETURNING *`,
        [title, author, year, id]
    );

    return result.rows[0];
}
