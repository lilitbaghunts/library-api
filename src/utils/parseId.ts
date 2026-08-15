import { AppError } from '../errors/AppError';

export function parseId(id: string): number {
    const value = Number(id);

    if (!Number.isInteger(value) || value <= 0) {
        throw new AppError(400, 'Invalid book id');
    }

    return value;
}
