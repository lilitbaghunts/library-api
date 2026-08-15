import { pool } from '../src/config/database';

afterEach(async () => {
    await pool.query('DELETE FROM borrowings');
    await pool.query('DELETE FROM books');
});

afterAll(async () => {
    await pool.end();
});
