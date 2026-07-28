import { randomUUID } from "crypto";

import { Product } from "../entities/Product";

import { ProductRepository } from "../repositories/ProductRepository";
import { CategoryRepository } from "../repositories/CategoryRepository";

import { CreateProductDto } from "../dto/product/CreateProductDto";
import { UpdateProductDto } from "../dto/product/UpdateProductDto";

export class ProductService {

    constructor(

        private readonly repository: ProductRepository,

        private readonly categoryRepository: CategoryRepository

    ) {}

    // =====================================
    // LISTAGEM PAGINADA
    // =====================================

    async getAll(
        page = 1,
        size = 10
    ) {

        const data = await this.repository.findAll(
            page,
            size
        );

        return {

            data,

            page,

            size

        };

    }

    // =====================================
    // BUSCA POR ID
    // =====================================

    async getById(id: string) {

        const product =
            await this.repository.findById(id);

        if (!product) {

            throw new Error("Produto não encontrado.");

        }

        return product;

    }

    // =====================================
    // BUSCA CATEGORIA
    // =====================================

    private async getCategory(categoryId: string) {

        const category =
            await this.categoryRepository.findById(categoryId);

        if (!category) {

            throw new Error("Categoria não encontrada.");

        }

        return category;

    }

    // =====================================
    // CREATE
    // =====================================

    async create(dto: CreateProductDto) {

        const category =
            await this.getCategory(dto.categoryId);

        const product = Product.create(

            randomUUID(),

            dto.name.trim(),

            dto.price,

            dto.stock,

            category

        );

        return this.repository.create(product);

    }

    // =====================================
    // UPDATE
    // =====================================

    async update(
        id: string,
        dto: UpdateProductDto
    ) {

        const product =
            await this.getById(id);

        let category = product.category;

        if (category.id !== dto.categoryId) {

            category =
                await this.getCategory(dto.categoryId);

        }

        product.update(

            dto.name.trim(),

            dto.price,

            dto.stock,

            category

        );

        return this.repository.update(product);

    }

    // =====================================
    // DELETE
    // =====================================

    async delete(id: string) {

        await this.getById(id);

        await this.repository.delete(id);

    }

}