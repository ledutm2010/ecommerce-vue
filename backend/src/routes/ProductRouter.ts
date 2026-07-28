import { Router } from "express";

import { ProductController } from "../controllers/ProductController";

import { ProductService } from "../services/ProductService";

import { ProductRepository } from "../repositories/ProductRepository";
import { CategoryRepository } from "../repositories/CategoryRepository";

import { validateData } from "../middleware/ValidateData";
import { authMiddleware } from "../middleware/AuthMiddleware";
import { authorize } from "../middleware/Authorize";

import {
    createProductSchema,
    updateProductSchema,
    productParamsSchema,
    paginationSchema
} from "../schemas/ProductSchema";

const router = Router();

// ================= DEPENDÊNCIAS =================

const productRepository = new ProductRepository();

const categoryRepository = new CategoryRepository();

const productService = new ProductService(
    productRepository,
    categoryRepository
);

const productController = new ProductController(
    productService
);

// ================= ROTAS PÚBLICAS =================

// GET /products
router.get(
    "/",
    validateData(paginationSchema, "query"),
    productController.getAll
);

// GET /products/:id
router.get(
    "/:id",
    validateData(productParamsSchema, "params"),
    productController.getById
);

// ================= ROTAS ADMIN =================

// POST
router.post(
    "/",
    authMiddleware,
    authorize("ADMIN"),
    validateData(createProductSchema),
    productController.create
);

// PUT
router.put(
    "/:id",
    authMiddleware,
    authorize("ADMIN"),
    validateData(productParamsSchema, "params"),
    validateData(updateProductSchema),
    productController.update
);

// DELETE
router.delete(
    "/:id",
    authMiddleware,
    authorize("ADMIN"),
    validateData(productParamsSchema, "params"),
    productController.delete
);

export default router;