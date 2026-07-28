import { randomUUID } from "crypto";

import { Category } from "../entities/Category";

import { CategoryRepository } from "../repositories/CategoryRepository";

import { CreateCategoryDto } from "../dto/category/CreateCategoryDto";
import { UpdateCategoryDto } from "../dto/category/UpdateCategoryDto";

export class CategoryService {

    constructor(
        private readonly repository: CategoryRepository
    ) {}

    // =====================================
    // LISTAGEM PAGINADA
    // =====================================

    async getAll(
        page = 1,
        size = 10
    ) {

        const data =
            await this.repository.findAll(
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

        const category =
            await this.repository.findById(id);

        if (!category) {

            throw new Error("Categoria não encontrada.");

        }

        return category;

    }

    // =====================================
    // CREATE
    // =====================================

    async create(dto: CreateCategoryDto) {

        const category = Category.create(

            randomUUID(),

            dto.name.trim()

        );

        return this.repository.create(category);

    }

    // =====================================
    // UPDATE
    // =====================================

    async update(
        id: string,
        dto: UpdateCategoryDto
    ) {

        const category =
            await this.getById(id);

        category.rename(
            dto.name.trim()
        );

        return this.repository.update(category);

    }

    // =====================================
    // DELETE
    // =====================================

    async delete(id: string) {

        await this.getById(id);

        await this.repository.delete(id);

    }

}