import { Request, Response, NextFunction } from "express";

import { BaseController } from "./BaseController";
import { UserService } from "../services/UserService";

import { UserListDto } from "../dto/user/UserListDto";
import { UserMapper } from "../mappers/UserMapper";

export class UserController extends BaseController<UserService> {

    constructor(service: UserService) {
        super(service);
    }

    getAll = (
        req: Request,
        res: Response,
        next: NextFunction
    ) =>
        this.execute(
            async () => {

                const page = Number(req.query.page) || 1;
                const size = Number(req.query.size) || 10;

                const result = await this.service.getAll(
                    page,
                    size
                );

                return UserListDto.create(

                    result.data.map(user =>
                        UserMapper.toDto(user)
                    ),

                    result.page,

                    result.size

                );

            },
            res,
            next
        );

    getById = (
        req: Request,
        res: Response,
        next: NextFunction
    ) =>
        this.execute(
            async () => {

                const user = await this.service.getById(
                    req.params.id
                );

                return UserMapper.toDto(user);

            },
            res,
            next
        );

    create = (
        req: Request,
        res: Response,
        next: NextFunction
    ) =>
        this.execute(
            async () => {

                const user = await this.service.create(
                    req.body
                );

                return UserMapper.toDto(user);

            },
            res,
            next,
            201
        );

    update = (
        req: Request,
        res: Response,
        next: NextFunction
    ) =>
        this.execute(
            async () => {

                const user = await this.service.update(
                    req.params.id,
                    req.body
                );

                return UserMapper.toDto(user);

            },
            res,
            next
        );

    delete = (
        req: Request,
        res: Response,
        next: NextFunction
    ) =>
        this.execute(
            async () => {

                await this.service.delete(
                    req.params.id
                );

                return null;

            },
            res,
            next,
            204
        );

}