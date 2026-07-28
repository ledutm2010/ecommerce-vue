import { Request, Response, NextFunction } from "express";

import { BaseController } from "./BaseController";

import { CategoryService } from "../services/CategoryService";

import { CategoryListDto } from "../dto/category/CategoryListDto";

import { CategoryMapper } from "../mappers/CategoryMapper";

export class CategoryController extends BaseController<CategoryService> {

    constructor(service: CategoryService) {

        super(service);

    }

    getAll = (

        req: Request,

        res: Response,

        next: NextFunction

    ) =>

        this.execute(

            async () => {

                const page = Number(req.query.page ?? 1);

                const size = Number(req.query.size ?? 10);

                const result = await this.service.getAll(

                    page,

                    size

                );

                return CategoryListDto.create(

                    CategoryMapper.toDtoList(result.data),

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

            async () =>

                CategoryMapper.toDto(

                    await this.service.getById(

                        req.params.id

                    )

                ),

            res,

            next

        );

    create = (

        req: Request,

        res: Response,

        next: NextFunction

    ) =>

        this.execute(

            async () =>

                CategoryMapper.toDto(

                    await this.service.create(

                        req.body

                    )

                ),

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

            async () =>

                CategoryMapper.toDto(

                    await this.service.update(

                        req.params.id,

                        req.body

                    )

                ),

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