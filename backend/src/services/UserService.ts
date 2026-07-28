import { randomUUID } from "crypto";

import { User } from "../entities/User";

import { UserRepository } from "../repositories/UserRepository";

import { hashPassword } from "../utils/Password";

import { CreateUserDto } from "../dto/user/CreateUserDto";
import { UpdateUserDto } from "../dto/user/UpdateUserDto";

export class UserService {

    constructor(
        private readonly repository: UserRepository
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

        const user =
            await this.repository.findById(id);

        if (!user) {

            throw new Error("Usuário não encontrado.");

        }

        return user;

    }

    // =====================================
    // VALIDAÇÃO DE E-MAIL
    // =====================================

    private async validateEmail(
        email: string,
        userId?: string
    ) {

        const existingUser =
            await this.repository.findByEmail(
                email.trim().toLowerCase()
            );

        if (
            existingUser &&
            existingUser.id !== userId
        ) {

            throw new Error(
                "E-mail já cadastrado."
            );

        }

    }

    // =====================================
    // CREATE
    // =====================================

    async create(dto: CreateUserDto) {

        await this.validateEmail(
            dto.email
        );

        const hashedPassword =
            await hashPassword(dto.password);

        const user = User.create(

            randomUUID(),

            dto.name.trim(),

            dto.email.trim().toLowerCase(),

            hashedPassword,

            "USER"

        );

        return this.repository.create(user);

    }

    // =====================================
    // UPDATE
    // =====================================

    async update(
        id: string,
        dto: UpdateUserDto
    ) {

        const user =
            await this.getById(id);

        await this.validateEmail(
            dto.email,
            id
        );

        user.update(

            dto.name.trim(),

            dto.email.trim().toLowerCase(),

            dto.role

        );

        return this.repository.update(user);

    }

    // =====================================
    // DELETE
    // =====================================

    async delete(id: string) {

        await this.getById(id);

        await this.repository.delete(id);

    }

}