import { pool } from "../config/Database";

import { Category } from "../entities/Category";

import { BaseRepository } from "./BaseRepository";

export class CategoryRepository implements BaseRepository<Category> {

    // =====================================================
    // CRUD
    // =====================================================

    async create(category: Category): Promise<Category> {

        const result = await pool.query(
            `
            INSERT INTO categories
            (
                id,
                name
            )
            VALUES
            (
                $1,
                $2
            )
            RETURNING *
            `,
            [
                category.id,
                category.name
            ]
        );

        return this.mapRowToCategory(result.rows[0]);

    }

    async findAll(
        page = 1,
        size = 10
    ): Promise<Category[]> {

        const offset = (page - 1) * size;

        const result = await pool.query(
            `
            SELECT
                id,
                name
            FROM categories
            ORDER BY name
            LIMIT $1
            OFFSET $2
            `,
            [
                size,
                offset
            ]
        );

        return result.rows.map(row =>
            this.mapRowToCategory(row)
        );

    }

    async findById(id: string): Promise<Category | null> {

        const result = await pool.query(
            `
            SELECT
                id,
                name
            FROM categories
            WHERE id = $1
            `,
            [id]
        );

        if (result.rowCount === 0) {

            return null;

        }

        return this.mapRowToCategory(result.rows[0]);

    }

    async findByName(name: string): Promise<Category | null> {

        const result = await pool.query(
            `
            SELECT
                id,
                name
            FROM categories
            WHERE LOWER(name) = LOWER($1)
            `,
            [name]
        );

        if (result.rowCount === 0) {

            return null;

        }

        return this.mapRowToCategory(result.rows[0]);

    }

    async update(category: Category): Promise<Category> {

        const result = await pool.query(
            `
            UPDATE categories
            SET
                name = $1
            WHERE id = $2
            RETURNING *
            `,
            [
                category.name,
                category.id
            ]
        );

        return this.mapRowToCategory(result.rows[0]);

    }

    async delete(id: string): Promise<void> {

        await pool.query(
            `
            DELETE FROM categories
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
            FROM categories
            `
        );

        return Number(result.rows[0].total);

    }

    // =====================================================
    // MAPPER
    // =====================================================

    private mapRowToCategory(row: any): Category {

        return Category.create(

            row.id,

            row.name

        );

    }

}