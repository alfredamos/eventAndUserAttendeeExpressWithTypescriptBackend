import { Router } from "express";
import {idValidationMiddleware} from "../middlewares/idValidationCheckMiddleware";
import {userController} from "../controllers/user.controller";
import {authorizationMiddleware} from "../middlewares/authorizationMiddleware";
import authenticationMiddleware from "../middlewares/authenticationMiddleware";

const router = Router();

router.param("id", idValidationMiddleware);

router.route("/:id")
    .get(authorizationMiddleware, userController.getUserById)
    .delete(authenticationMiddleware, userController.deleteUserById);

router.route("/by-email/:email")
    .get(userController.getUserByEmail);

router.route("/")
    .get(userController.getAllUsers);


export default router;