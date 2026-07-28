import { Router } from "express";

import { CategoryController } from "../controllers/CategoryController";

import { CategoryService } from "../services/CategoryService";

import { CategoryRepository } from "../repositories/CategoryRepository";

import { validateData } from "../middleware/ValidateData";
import { authMiddleware } from "../middleware/AuthMiddleware";
import { authorize } from "../middleware/Authorize";

import {
  categoryQueryPaginationSchema,
  categoryParamsSchema,
  createCategorySchema
} from "../schemas/CategorySchema";

const router = Router();

// ================= DEPENDÊNCIAS =================

const categoryRepository = new CategoryRepository();

const categoryService = new CategoryService(
  categoryRepository
);

const categoryController = new CategoryController(
  categoryService
);

// ================= ROTAS PÚBLICAS =================

// GET /category
router.get(
  "/",
  validateData(categoryQueryPaginationSchema, "query"),
  categoryController.getAll
);

// GET /category/:id
router.get(
  "/:id",
  validateData(categoryParamsSchema, "params"),
  categoryController.getById
);

// ================= ROTAS ADMIN =================

// POST
router.post(
  "/",
  authMiddleware,
  authorize("ADMIN"),
  validateData(createCategorySchema),
  categoryController.create
);

// PUT
router.put(
  "/:id",
  authMiddleware,
  authorize("ADMIN"),
  validateData(categoryParamsSchema, "params"),
  validateData(createCategorySchema),
  categoryController.update
);

// DELETE
router.delete(
  "/:id",
  authMiddleware,
  authorize("ADMIN"),
  validateData(categoryParamsSchema, "params"),
  categoryController.delete
);

export default router;