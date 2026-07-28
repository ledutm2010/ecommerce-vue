import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export function validateData(
    schema: ZodSchema,
    source: "body" | "params" | "query" = "body"
) {

    return (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        const result = schema.safeParse(req[source]);

        if (!result.success) {

            return res.status(400).json({

                message: "Dados inválidos.",

                errors: result.error.format()

            });

        }

        req[source] = result.data as typeof req[typeof source];

        next();

    };

}