export interface UpdateUserDto {

    name: string;

    email: string;

    role: "ADMIN" | "USER";

}