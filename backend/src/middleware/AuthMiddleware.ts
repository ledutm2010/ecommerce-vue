import { Request, Response, NextFunction } from "express";

import { verifyToken } from "../utils/Jwt";

declare global {

    namespace Express {

        interface Request {

            user?: {

                id: string;

                role: string;

            };

        }

    }

}

export function authMiddleware(

    req: Request,

    res: Response,

    next: NextFunction

) {

    const authorization =
        req.headers.authorization;

    if (!authorization) {

        return res.status(401).json({

            message: "Token não informado."

        });

    }

    const [, token] =
        authorization.split(" ");

    if (!token) {

        return res.status(401).json({

            message: "Token inválido."

        });

    }

    try {

        const payload =
            verifyToken(token);

        req.user = {

            id: payload.id,

            role: payload.role

        };

        next();

    }

    catch {

        return res.status(401).json({

            message: "Token inválido ou expirado."

        });

    }

}