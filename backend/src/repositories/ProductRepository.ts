import { pool } from "../config/Database";

import { Product } from "../entities/Product";
import { Category } from "../entities/Category";

import { BaseRepository } from "./BaseRepository";

const BASE_SELECT = `
SELECT

    p.id,
    p.name,
    p.price,
    p.stock,

    c.id   AS category_id,
    c.name AS category_name

FROM products p

INNER JOIN categories c
    ON c.id = p.category_id
`;

export class ProductRepository implements BaseRepository<Product> {

    // =====================================================
    // CRUD
    // =====================================================

    async create(product: Product): Promise<Product> {

        await pool.query(
            `
            INSERT INTO products
            (
                id,
                name,
                price,
                stock,
                category_id
            )
            VALUES
            (
                $1,
                $2,
                $3,
                $4,
                $5
            )
            `,
            [
                product.id,
                product.name,
                product.price,
                product.stock,
                product.category.id
            ]
        );

        return (await this.findById(product.id))!;

    }

    async findAll(
        page = 1,
        size = 10
    ): Promise<Product[]> {

        const offset = (page - 1) * size;

        const result = await pool.query(
            `
            ${BASE_SELECT}

            ORDER BY p.name

            LIMIT $1
            OFFSET $2
            `,
            [
                size,
                offset
            ]
        );

        return result.rows.map(row =>
            this.mapRowToProduct(row)
        );

    }

    async findById(id: string): Promise<Product | null> {

        const result = await pool.query(
            `
            ${BASE_SELECT}

            WHERE p.id = $1
            `,
            [id]
        );

        if (result.rowCount === 0) {

            return null;

        }

        return this.mapRowToProduct(result.rows[0]);

    }

    async update(product: Product): Promise<Product> {

        await pool.query(
            `
            UPDATE products

            SET

                name = $1,

                price = $2,

                stock = $3,

                category_id = $4

            WHERE id = $5
            `,
            [
                product.name,
                product.price,
                product.stock,
                product.category.id,
                product.id
            ]
        );

        return (await this.findById(product.id))!;

    }

    async delete(id: string): Promise<void> {

        await pool.query(
            `
            DELETE FROM products

            WHERE id = $1
            `,
            [id]
        );

    }

    // =====================================================
    // CONSULTAS
    // =====================================================

    async count(): Promise<number> {

        const result = await pool.query(
            `
            SELECT COUNT(*) AS total

            FROM products
            `
        );

        return Number(result.rows[0].total);

    }

    async sumStock(): Promise<number> {

        const result = await pool.query(
            `
            SELECT COALESCE(SUM(stock),0) AS total

            FROM products
            `
        );

        return Number(result.rows[0].total);

    }

    async findLatest(limit = 5): Promise<Product[]> {

        const result = await pool.query(
            `
            ${BASE_SELECT}

            ORDER BY p.id DESC

            LIMIT $1
            `,
            [limit]
        );

        return result.rows.map(row =>
            this.mapRowToProduct(row)
        );

    }

    async findLowStock(limit = 10): Promise<Product[]> {

        const result = await pool.query(
            `
            ${BASE_SELECT}

            WHERE p.stock <= 5

            ORDER BY p.stock ASC

            LIMIT $1
            `,
            [limit]
        );

        return result.rows.map(row =>
            this.mapRowToProduct(row)
        );

    }

    // =====================================================
    // MAPPER
    // =====================================================

    private mapRowToProduct(row: any): Product {

        const category = Category.create(

            row.category_id,

            row.category_name

        );

        return Product.create(

            row.id,

            row.name,

            Number(row.price),

            Number(row.stock),

            category

        );

    }

}