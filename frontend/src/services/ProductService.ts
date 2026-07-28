import type { Product } from "../model/product.model";
import type { Page } from "../model/page.model";

import {
    productApi,
    type ProductResponseDto,
    type ProductListDto,
    type ProductCreateDto,
    type ProductUpdateDto
} from "../api/productApi";

export class ProductService {

    // ==========================================
    // LISTAR
    // ==========================================

    async getAll(
        page = 1,
        size = 10
    ): Promise<Page<Product>> {

        const response: ProductListDto =
            await productApi.getAll(page, size);

        return {

            data: response.data.map(product =>
                this.toModel(product)
            ),

            page: response.page,

            size: response.size

        };

    }

    // ==========================================
    // BUSCAR
    // ==========================================

    async getById(id: string): Promise<Product> {

        const response =
            await productApi.getById(id);

        return this.toModel(response);

    }

    // ==========================================
    // CRIAR
    // ==========================================

    async create(product: Omit<Product, "id">) {

        const dto: ProductCreateDto = {

            name: product.name,

            price: product.price,

            stock: product.stock,

            categoryId: product.category.id

        };

        const response =
            await productApi.create(dto);

        return this.toModel(response);

    }

    // ==========================================
    // ATUALIZAR
    // ==========================================

    async update(
        id: string,
        product: Omit<Product, "id">
    ) {

        const dto: ProductUpdateDto = {

            name: product.name,

            price: product.price,

            stock: product.stock,

            categoryId: product.category.id

        };

        const response =
            await productApi.update(
                id,
                dto
            );

        return this.toModel(response);

    }

    // ==========================================
    // EXCLUIR
    // ==========================================

    async delete(id: string) {

        await productApi.delete(id);

    }

    // ==========================================
    // MAPPER
    // ==========================================

    private toModel(dto: ProductResponseDto): Product {

        return {

            id: dto.id,

            name: dto.name,

            price: Number(dto.price),

            stock: Number(dto.stock),

            image: "",

            discount: 0,

            category: {

                id: dto.category.id,

                name: dto.category.name

            }

        };

    }

}

export const productService =
    new ProductService();