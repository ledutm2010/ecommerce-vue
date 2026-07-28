import { z } from "zod";

export const createProductSchema = z.object({

    name: z
        .string()
        .min(3),

    price: z.coerce
        .number()
        .positive(),

    stock: z.coerce
        .number()
        .int()
        .min(0),

    categoryId: z
        .uuid()

});

export const updateProductSchema = createProductSchema;

export const productParamsSchema = z.object({

    id: z.uuid()

});

export const paginationSchema = z.object({

    page: z.coerce.number().int().positive().default(1),

    size: z.coerce.number().int().positive().default(10)

});