import { api } from "./api";

// ==========================================
// DTOs
// ==========================================

export interface CategoryDto {

    id: string;

    name: string;

}

export interface ProductResponseDto {

    id: string;

    name: string;

    price: number;

    stock: number;

    category: CategoryDto;

}

export interface ProductCreateDto {

    name: string;

    price: number;

    stock: number;

    categoryId: string;

}

export interface ProductUpdateDto {

    name: string;

    price: number;

    stock: number;

    categoryId: string;

}

export interface ProductListDto {

    data: ProductResponseDto[];

    page: number;

    size: number;

}

// ==========================================
// API
// ==========================================

export const productApi = {

    async getAll(
        page = 1,
        size = 10
    ) {

        const response = await api.get<ProductListDto>(
            `/products?page=${page}&size=${size}`
        );

        return response.data;

    },

    async getById(id: string) {

        const response = await api.get<ProductResponseDto>(
            `/products/${id}`
        );

        return response.data;

    },

    async create(data: ProductCreateDto) {

        const response = await api.post<ProductResponseDto>(
            "/products",
            data
        );

        return response.data;

    },

    async update(
        id: string,
        data: ProductUpdateDto
    ) {

        const response = await api.put<ProductResponseDto>(
            `/products/${id}`,
            data
        );

        return response.data;

    },

    async delete(id: string) {

        await api.delete(
            `/products/${id}`
        );

    }

};