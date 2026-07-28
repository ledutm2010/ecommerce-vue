export enum Role {
    ADMIN = "ADMIN",
    CUSTOMER = "USER"
}

export interface User {
    id: string;
    username: string;
    email: string;
    role: Role;
}