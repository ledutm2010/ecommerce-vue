import { Request, Response, NextFunction } from "express";

import { BaseController } from "./BaseController";

import { AuthService } from "../services/AuthService";

import { LoginResponseDto } from "../dto/auth/LoginResponseDto";
import { UserMapper } from "../mappers/UserMapper";

export class AuthController extends BaseController<AuthService> {

    constructor(service: AuthService) {

        super(service);

    }

    login = (

        req: Request,

        res: Response,

        next: NextFunction

    ) =>

        this.execute(

            async () => {

                const result = await this.service.login(

                    req.body.email,

                    req.body.password

                );

                return LoginResponseDto.create(

                    result.token,

                    UserMapper.toDto(result.user)

                );

            },

            res,

            next

        );

}