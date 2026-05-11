import { Router } from "express";
import {idMiddleware} from "../middlewares/idCheckMiddleware";
import {userController} from "../controllers/user.controller";

const router = Router();

router.param("id", idMiddleware);

router.route("/:id")
    .get(userController.getUserById)
    .delete(userController.deleteUserById);

router.route("/by-email/:email")
    .get(userController.getUserByEmail);

router.route("/")
    .get(userController.getAllUsers);


export default router;