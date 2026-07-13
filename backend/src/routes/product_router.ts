import { Router } from "express";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/product_controller";

import { validateData } from "../middleware/validateData";

import {
  createProductSchema,
  productParamsSchema
} from "../schemas/product_schema";

const router = Router();

// GET /products
router.get("/", getProducts);

// POST /products
router.post(
  "/",
  validateData(createProductSchema),
  createProduct
);

// PUT /products/:id
router.put(
  "/:id",
  validateData(productParamsSchema, "params"),
  validateData(createProductSchema),
  updateProduct
);

// DELETE /products/:id
router.delete(
  "/:id",
  validateData(productParamsSchema, "params"),
  deleteProduct
);

export default router;