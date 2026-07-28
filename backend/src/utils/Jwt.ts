import jwt, { JwtPayload } from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "123456";

const EXPIRES_IN = "24h";

/**
 * Gera um token JWT.
 */
export function generateToken(
    id: string,
    role: string
): string {

    return jwt.sign(
        {
            id,
            role
        },
        SECRET,
        {
            expiresIn: EXPIRES_IN
        }
    );

}

/**
 * Valida um token JWT.
 */
export function verifyToken(
    token: string
): JwtPayload {

    return jwt.verify(
        token,
        SECRET
    ) as JwtPayload;

}