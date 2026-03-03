import { Router } from "express";
import {userController, userController as UserController} from "../controllers/user.controller";

const router = Router();

//----> Delete and get user by id end-points.
router.route("/:id")
    .delete(userController.deleteUserById)
    .get(userController.getUserById);

//----> Get all users end-point.
router.route("/")
    .get(UserController.getAllUsers);

export default router;