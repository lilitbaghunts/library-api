import { Request, Response, NextFunction } from 'express';
import { ZodType } from 'zod';
import { AppError } from '../errors/AppError';

export function validate(schema: ZodType) {
    return (req: Request, res: Response, next: NextFunction) => {
        const validationResult = schema.safeParse(req.body);

        if (!validationResult.success) {
            return next(
                new AppError(400, validationResult.error.issues[0].message)
            );
        }
        req.body = validationResult.data;

        next();
    };
}
