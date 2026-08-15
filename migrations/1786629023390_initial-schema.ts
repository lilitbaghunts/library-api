import type { ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';
import { truncate } from 'node:fs';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.createTable('books', {
        id: {
            type: 'serial',
            primaryKey: true
        },
        title: {
            type: 'text',
            notNull: true
        },
        author: {
            type: 'text',
            notNull: true
        },
        year: {
            type: 'integer',
            notNull: true
        },
        available: {
            type: 'boolean',
            notNull: true,
            default: true
        }
    });

    pgm.createTable('borrowings', {
        id: {
            type: 'serial',
            primaryKey: true
        },
        book_id: {
            type: 'integer',
            notNull: true,
            references: 'books(id)'
        },
        borrowed_at: {
            type: 'timestamp',
            notNull: true,
            default: pgm.func('now()')
        },
        returned_at: {
            type: 'timestamp'
        }
    });

    pgm.createIndex('borrowings', 'book_id', {
        name: 'one_active_borrowing_per_book',
        unique: true,
        where: 'returned_at IS NULL'
    });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropTable('borrowings');
    pgm.dropTable('books');
}
