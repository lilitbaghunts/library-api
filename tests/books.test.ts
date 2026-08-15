import request from 'supertest';
import app from '../src/app';
import { createTestBook } from './helpers/book';

describe('Book API', () => {
    it('should create a new book', async () => {
        const response = await request(app).post('/books').send({
            title: 'Test Book',
            author: 'Test Author',
            year: 2023
        });
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('id');
    });

    it('should retrieve all books', async () => {
        const response = await request(app).get('/books');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should retrieve a single book by ID', async () => {
        const bookId = await createTestBook();
        const response = await request(app).get(`/books/${bookId}`);
        expect(response.status).toBe(200);
        expect(response.body.id).toBe(bookId);
    });

    it('should update an existing book', async () => {
        const bookId = await createTestBook();
        const response = await request(app).patch(`/books/${bookId}`).send({
            title: 'Updated Test Book',
            author: 'Updated Test Author',
            year: 2024
        });
        expect(response.status).toBe(200);
        expect(response.body.title).toBe('Updated Test Book');
        expect(response.body.available).toBe(true);
    });

    it('should delete an existing book', async () => {
        const bookId = await createTestBook();
        const response = await request(app).delete(`/books/${bookId}`);
        expect(response.status).toBe(204);
    });

    it('should return 400 when creating a book with invalid data', async () => {
        const response = await request(app).post('/books').send({
            title: '',
            author: 'Test Author',
            year: 2023
        });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('Title is required');
    });

    it('should return 400 for an invalid book ID', async () => {
        const response = await request(app).get('/books/abc');

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('Invalid book id');
    });

    it('should return 404 for a non-existent book', async () => {
        const response = await request(app).get('/books/9999');

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Book not found');
    });

    it('should return 400 when updating a book with empty body', async () => {
        const bookId = await createTestBook();
        const response = await request(app).patch(`/books/${bookId}`).send({});

        expect(response.status).toBe(400);
        expect(response.body.message).toBe(
            'At least one field is required for update'
        );
    });

    it('should return 404 when updating a nonexistent book', async () => {
        const response = await request(app).patch('/books/9999').send({
            title: 'Updated Test Book'
        });

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Book not found');
    });

    it('should return 404 when deleting a nonexistent book', async () => {
        const response = await request(app).delete('/books/9999');

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Book not found');
    });

    it('should return 400 when creating a book with an invalid year', async () => {
        const response = await request(app).post('/books').send({
            title: 'Test Book',
            author: 'Test Author',
            year: 2030
        });

        expect(response.status).toBe(400);
    });

    it('should return 400 when updating a book with an invalid year', async () => {
        const bookId = await createTestBook();

        const response = await request(app).patch(`/books/${bookId}`).send({
            year: 2030
        });

        expect(response.status).toBe(400);
    });
});
