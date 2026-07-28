import { z } from "zod"

// GET /category?page=1&size=10
export const categoryQueryPaginationSchema = z.object({
  page: z.coerce
    .number()
    .int()
    .positive()
    .default(1),

  size: z.coerce
    .number()
    .int()
    .positive()
    .default(10)
})

// /category/:id
export const categoryParamsSchema = z.object({
  id: z.string().uuid()
})

// POST /category
export const createCategorySchema = z.object({
  name: z
    .string()
    .min(3, "O nome deve possuir pelo menos 3 caracteres")
})