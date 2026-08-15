import request from 'supertest';
import app from '../../src/app';

export async function createTestBook() {
    const response = await request(app).post('/books').send({
        title: 'Test Book',
        author: 'Test Author',
        year: 2023
    });
    return response.body.id;
}
