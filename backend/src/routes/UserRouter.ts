import { Router } from "express";

import { UserController } from "../controllers/UserController";

import { UserRepository } from "../repositories/UserRepository";

import { UserService } from "../services/UserService";

import { authMiddleware } from "../middleware/AuthMiddleware";
import { authorize } from "../middleware/Authorize";
import { validateData } from "../middleware/ValidateData";

import {

    createUserSchema,

    updateUserSchema,

    userParamsSchema

} from "../schemas/UserSchema";

const router = Router();

const repository =
    new UserRepository();

const service =
    new UserService(repository);

const controller =
    new UserController(service);

router.post(

    "/",

    validateData(createUserSchema),

    controller.create

);

router.get(

    "/",

    authMiddleware,

    authorize("ADMIN"),

    controller.getAll

);

router.get(

    "/:id",

    authMiddleware,

    authorize("ADMIN"),

    validateData(userParamsSchema, "params"),

    controller.getById

);

router.put(

    "/:id",

    authMiddleware,

    authorize("ADMIN"),

    validateData(userParamsSchema, "params"),

    validateData(updateUserSchema),

    controller.update

);

router.delete(

    "/:id",

    authMiddleware,

    authorize("ADMIN"),

    validateData(userParamsSchema, "params"),

    controller.delete

);

export default router;