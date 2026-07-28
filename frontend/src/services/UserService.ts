import { userApi } from "../api/userApi";

export interface User {

    id: string;

    name: string;

    email: string;

    role: "ADMIN" | "USER";

}

export class UserService {

    async getAll(
        page = 1,
        size = 10
    ) {

        const response = await userApi.getAll(
            page,
            size
        );

        return {

            data: response.data.map(user => this.toModel(user)),

            page: response.page,

            size: response.size

        };

    }

    async getById(id: string): Promise<User> {

        const response =
            await userApi.getById(id);

        return this.toModel(response);

    }

    async create(data: {

        name: string;

        email: string;

        password: string;

    }) {

        const response =
            await userApi.create(data);

        return this.toModel(response);

    }

    async update(

        id: string,

        data: {

            name: string;

            email: string;

            role: "ADMIN" | "USER";

        }

    ) {

        const response =
            await userApi.update(
                id,
                data
            );

        return this.toModel(response);

    }

    async delete(id: string) {

        await userApi.delete(id);

    }

    private toModel(dto: any): User {

        return {

            id: dto.id,

            name: dto.name,

            email: dto.email,

            role: dto.role

        };

    }

}

export const userService = new UserService();