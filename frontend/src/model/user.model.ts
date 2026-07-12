export enum Role {
    ADMIN = "ADMIN",
    CUSTOMER = "USER"
}

export class User {
    constructor(
        public id: number,
        public username: string,
        public email: string,
        public role: Role
    ) {}
}