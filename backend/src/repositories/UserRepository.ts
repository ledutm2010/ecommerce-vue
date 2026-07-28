import { pool } from "../config/Database";
import { User } from "../entities/User";
import { BaseRepository } from "./BaseRepository";

const BASE_SELECT = `
SELECT
    id,
    name,
    email,
    password,
    role
FROM users
`;

export class UserRepository implements BaseRepository<User> {

    // =====================================================
    // CRUD
    // =====================================================

    async create(user: User): Promise<User> {

        const result = await pool.query(
            `
            INSERT INTO users
            (
                id,
                name,
                email,
                password,
                role
            )
            VALUES
            (
                $1,
                $2,
                $3,
                $4,
                $5
            )
            RETURNING *
            `,
            [
                user.id,
                user.name,
                user.email,
                user.password,
                user.role
            ]
        );

        if (result.rowCount === 0) {
            throw new Error("Erro ao criar usuário.");
        }

        return this.mapRowToUser(result.rows[0]);

    }

    async findAll(
        page = 1,
        size = 10
    ): Promise<User[]> {

        const offset = (page - 1) * size;

        const result = await pool.query(
            `
            ${BASE_SELECT}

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
            this.mapRowToUser(row)
        );

    }

    async findById(id: string): Promise<User | null> {

        const result = await pool.query(
            `
            ${BASE_SELECT}
            WHERE id = $1
            `,
            [id]
        );

        if (result.rowCount === 0) {
            return null;
        }

        return this.mapRowToUser(result.rows[0]);

    }

    async update(user: User): Promise<User> {

        const result = await pool.query(
            `
            UPDATE users
            SET
                name = $1,
                email = $2,
                role = $3
            WHERE id = $4
            RETURNING *
            `,
            [
                user.name,
                user.email,
                user.role,
                user.id
            ]
        );

        if (result.rowCount === 0) {
            throw new Error("Usuário não encontrado.");
        }

        return this.mapRowToUser(result.rows[0]);

    }

    async delete(id: string): Promise<void> {

        await pool.query(
            `
            DELETE FROM users
            WHERE id = $1
            `,
            [id]
        );

    }

    async count(): Promise<number> {

        const result = await pool.query(
            `
            SELECT COUNT(*) AS total
            FROM users
            `
        );

        return Number(result.rows[0].total);

    }

    // =====================================================
    // Métodos auxiliares
    // =====================================================

    async findByEmail(email: string): Promise<User | null> {

        const result = await pool.query(
            `
            ${BASE_SELECT}
            WHERE LOWER(email) = LOWER($1)
            `,
            [email]
        );

        if (result.rowCount === 0) {
            return null;
        }

        return this.mapRowToUser(result.rows[0]);

    }

    async updatePassword(
        id: string,
        password: string
    ): Promise<void> {

        await pool.query(
            `
            UPDATE users
            SET password = $1
            WHERE id = $2
            `,
            [
                password,
                id
            ]
        );

    }

    async findLatest(limit = 5): Promise<User[]> {

        const result = await pool.query(
            `
            ${BASE_SELECT}
            ORDER BY id DESC
            LIMIT $1
            `,
            [limit]
        );

        return result.rows.map(row =>
            this.mapRowToUser(row)
        );

    }

    // =====================================================
    // Mapper
    // =====================================================

    private mapRowToUser(row: any): User {

        return User.create(
            row.id,
            row.name,
            row.email,
            row.password,
            row.role
        );

    }

}