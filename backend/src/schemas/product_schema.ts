import { z } from "zod"

// POST /products
export const createProductSchema = z.object({

  name: z
    .string()
    .min(3, "Nome deve possuir pelo menos 3 caracteres"),

  price: z
    .number()
    .positive("Preço deve ser maior que zero"),

  categoryId: z
    .uuid("Categoria inválida")

})

// DELETE /products/:id
export const productParamsSchema = z.object({
  id: z.uuid()
})