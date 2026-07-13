import { Router } from "express";

import {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} from "../controllers/category_controller";

import { validateData } from "../middleware/validateData";

import {
  categoryQueryPaginationSchema,
  categoryParamsSchema,
  createCategorySchema
} from "../schemas/category_schema";

const router = Router();

// GET /category?page=1&size=10
router.get(
  "/",
  validateData(categoryQueryPaginationSchema, "query"),
  getCategories
);

// GET /category/:id
router.get(
  "/:id",
  validateData(categoryParamsSchema, "params"),
  getCategoryById
);

// POST /category
router.post(
  "/",
  validateData(createCategorySchema),
  createCategory
);

// PUT /category/:id
router.put(
  "/:id",
  validateData(categoryParamsSchema, "params"),
  updateCategory
);

// DELETE /category/:id
router.delete(
  "/:id",
  validateData(categoryParamsSchema, "params"),
  deleteCategory
);

export default router;