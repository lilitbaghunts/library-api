import { z } from 'zod';

export const createBookSchema = z.object({
    title: z.string().nonempty('Title is required'),
    author: z.string().nonempty('Author is required'),
    year: z.number().int().min(1).max(new Date().getFullYear())
});

export const updateBookSchema = z
    .object({
        title: z.string().nonempty('Title is required').optional(),
        author: z.string().nonempty('Author is required').optional(),
        year: z.number().int().min(1).max(new Date().getFullYear()).optional()
    })
    .refine((data) => {
        return Object.values(data).some((value) => value !== undefined);
    }, 'At least one field is required for update');
