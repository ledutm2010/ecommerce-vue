export type UserRole = "ADMIN" | "USER";

export class User {

    private constructor(

        public readonly id: string,

        public name: string,

        public email: string,

        public password: string,

        public role: UserRole

    ) {}

    static create(

        id: string,

        name: string,

        email: string,

        password: string,

        role: UserRole = "USER"

    ): User {

        if (name.trim().length < 3) {
            throw new Error("Nome inválido.");
        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            throw new Error("E-mail inválido.");
        }

        if (password.length < 6) {
            throw new Error(
                "Senha deve possuir pelo menos 6 caracteres."
            );
        }

        return new User(
            id,
            name,
            email.toLowerCase(),
            password,
            role
        );

    }

    update(

        name: string,

        email: string,

        role: UserRole

    ): void {

        if (name.trim().length < 3) {
            throw new Error("Nome inválido.");
        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            throw new Error("E-mail inválido.");
        }

        this.name = name;
        this.email = email.toLowerCase();
        this.role = role;

    }

}