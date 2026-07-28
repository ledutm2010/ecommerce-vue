import { api } from "./api";

// ==========================================
// DTOs
// ==========================================

export interface CategoryResponseDto {
    id: string;
    name: string;
}

export interface CategoryCreateDto {
    name: string;
}

export interface CategoryUpdateDto {
    name: string;
}

export interface CategoryPageDto {
    data: CategoryResponseDto[];
    page: number;
    size: number;
}

// ==========================================
// API
// ==========================================

export const categoryApi = {

    async getAll(page = 1, size = 10) {

        const response = await api.get<CategoryPageDto>(
            `/categories?page=${page}&size=${size}`
        );

        return response.data;
    },

    async getById(id: string) {

        const response = await api.get<CategoryResponseDto>(
            `/categories/${id}`
        );

        return response.data;
    },

    async create(data: CategoryCreateDto) {

        const response = await api.post<CategoryResponseDto>(
            "/categories",
            data
        );

        return response.data;
    },

    async update(
        id: string,
        data: CategoryUpdateDto
    ) {

        const response = await api.put<CategoryResponseDto>(
            `/categories/${id}`,
            data
        );

        return response.data;
    },

    async delete(id: string) {

        await api.delete(
            `/categories/${id}`
        );
    }

};