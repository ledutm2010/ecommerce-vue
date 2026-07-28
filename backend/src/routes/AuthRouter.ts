import { Router } from "express";

import { AuthController } from "../controllers/AuthController";
import { AuthService } from "../services/AuthService";

import { UserRepository } from "../repositories/UserRepository";

import { validateData } from "../middleware/ValidateData";

import { loginSchema } from "../schemas/AuthSchema";

const router = Router();

const userRepository =
    new UserRepository();

const authService =
    new AuthService(
        userRepository
    );

const authController =
    new AuthController(
        authService
    );

router.post(

    "/login",

    validateData(loginSchema),

    authController.login

);

export default router;