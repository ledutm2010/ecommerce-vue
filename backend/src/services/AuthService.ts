import { UserRepository } from "../repositories/UserRepository";

import { comparePassword } from "../utils/Password";
import { generateToken } from "../utils/Jwt";

export class AuthService {

    constructor(
        private readonly repository: UserRepository
    ) {}

    async login(
        email: string,
        password: string
    ) {

        const user =
            await this.repository.findByEmail(email);

        if (!user) {
            throw new Error("E-mail ou senha inválidos.");
        }

        const passwordMatches =
            await comparePassword(
                password,
                user.password
            );

        if (!passwordMatches) {
            throw new Error("E-mail ou senha inválidos.");
        }

        return {

            token: generateToken(
                user.id,
                user.role
            ),

            user

        };

    }

}