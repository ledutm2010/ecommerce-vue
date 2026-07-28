import { Request, Response, NextFunction } from "express";

import { BaseController } from "./BaseController";

import { ProductService } from "../services/ProductService";

import { ProductListDto } from "../dto/product/ProductListDto";

import { ProductMapper } from "../mappers/ProductMapper";

export class ProductController extends BaseController<ProductService> {

    constructor(service: ProductService) {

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

                return ProductListDto.create(

                    ProductMapper.toDtoList(

                        result.data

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

            async () =>

                ProductMapper.toDto(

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

                ProductMapper.toDto(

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

                ProductMapper.toDto(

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