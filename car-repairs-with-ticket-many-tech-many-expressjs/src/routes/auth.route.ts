import { Router } from "express";
import {authController} from "../controllers/auth.controller";

const router = Router();

router.route("/change-password")
    .patch(authController.changeUserPassword);

router.route("/change-role")
    .patch(authController.changeUserRole);

router.route("/edit-profile")
    .patch(authController.editUserProfile);

router.route("/me")
    .get(authController.getCurrentUser);

router.route("/login")
    .post(authController.loginUser);

router.route("/logout")
    .post(authController.logoutUser);

router.route("/refresh")
    .post(authController.refreshUserToken);

router.route("/signup")
    .post(authController.signupUser);

export default router;