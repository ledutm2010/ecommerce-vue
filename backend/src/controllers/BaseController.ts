import { Response, NextFunction } from "express";

export abstract class BaseController<TService> {

    protected constructor(
        protected readonly service: TService
    ) {}

    protected async execute<T>(

        action: () => Promise<T>,

        res: Response,

        next: NextFunction,

        status = 200

    ) {

        try {

            const result = await action();

            if (status === 204) {

                return res.sendStatus(204);

            }

            return res
                .status(status)
                .json(result);

        }

        catch (error) {

            next(error);

        }

    }

}