
import { z } from "zod";

export const createUserSchema = z.object({

    name: z.string().trim().min(3),

    email: z.email(),

    password: z.string().min(6)

});

export const updateUserSchema = z.object({

    name: z.string().trim().min(3),

    email: z.email(),

    role: z.enum([

        "ADMIN",

        "USER"

    ])

});

export const userParamsSchema = z.object({

    id: z.uuid()

});