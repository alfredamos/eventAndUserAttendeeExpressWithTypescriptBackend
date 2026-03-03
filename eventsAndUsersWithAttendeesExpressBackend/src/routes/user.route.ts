import { Router } from "express";
import {userController, userController as UserController} from "../controllers/user.controller";
import {ownerCheckMiddlewareById} from "../middlewares/ownerCheckMiddlewareById";
import {adminAuthorizationMiddleware} from "../middlewares/adminAuthorization.middleware";

const router = Router();

//----> Delete and get user by id end-points.
router.route("/:id")
    .delete(ownerCheckMiddlewareById, userController.deleteUserById)
    .get(ownerCheckMiddlewareById, userController.getUserById);

//----> Get all users end-point.
router.route("/")
    .get(adminAuthorizationMiddleware, UserController.getAllUsers);

export default router;