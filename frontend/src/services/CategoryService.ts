import type { Category } from "../model/category.model";
import type { Page } from "../model/page.model";

import {
    categoryApi,
    type CategoryResponseDto,
    type CategoryPageDto,
    type CategoryCreateDto,
    type CategoryUpdateDto
} from "../api/categoryApi";

export class CategoryService {

    // ==========================================
    // LISTAR
    // ==========================================

    async getAll(
        page = 1,
        size = 10
    ): Promise<Page<Category>> {

        const response: CategoryPageDto =
            await categoryApi.getAll(page, size);

        return {

            data: response.data.map(category =>
                this.toModel(category)
            ),

            page: response.page,

            size: response.size

        };

    }

    // ==========================================
    // BUSCAR
    // ==========================================

    async getById(id: string): Promise<Category> {

        const response =
            await categoryApi.getById(id);

        return this.toModel(response);

    }

    // ==========================================
    // CRIAR
    // ==========================================

    async create(category: Omit<Category, "id">) {

        const dto: CategoryCreateDto = {

            name: category.name

        };

        const response =
            await categoryApi.create(dto);

        return this.toModel(response);

    }

    // ==========================================
    // ATUALIZAR
    // ==========================================

    async update(
        id: string,
        category: Omit<Category, "id">
    ) {

        const dto: CategoryUpdateDto = {

            name: category.name

        };

        const response =
            await categoryApi.update(
                id,
                dto
            );

        return this.toModel(response);

    }

    // ==========================================
    // EXCLUIR
    // ==========================================

    async delete(id: string) {

        await categoryApi.delete(id);

    }

    // ==========================================
    // MAPPER
    // ==========================================

    private toModel(dto: CategoryResponseDto): Category {

        return {

            id: dto.id,

            name: dto.name

        };

    }

}

export const categoryService =
    new CategoryService();