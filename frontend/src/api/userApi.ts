import { api } from "./api";

export interface UserResponseDto {

    id: string;

    name: string;

    email: string;

    role: "ADMIN" | "USER";

}

export interface UserCreateDto {

    name: string;

    email: string;

    password: string;

}

export interface UserUpdateDto {

    name: string;

    email: string;

    role: "ADMIN" | "USER";

}

export interface UserListDto {

    data: UserResponseDto[];

    page: number;

    size: number;

}

export const userApi = {

    async getAll(
        page = 1,
        size = 10
    ) {

        const response = await api.get<UserListDto>(
            `/users?page=${page}&size=${size}`
        );

        return response.data;

    },

    async getById(id: string) {

        const response = await api.get<UserResponseDto>(
            `/users/${id}`
        );

        return response.data;

    },

    async create(data: UserCreateDto) {

        const response = await api.post<UserResponseDto>(
            "/users",
            data
        );

        return response.data;

    },

    async update(
        id: string,
        data: UserUpdateDto
    ) {

        const response = await api.put<UserResponseDto>(
            `/users/${id}`,
            data
        );

        return response.data;

    },

    async delete(id: string) {

        await api.delete(`/users/${id}`);

    }

};