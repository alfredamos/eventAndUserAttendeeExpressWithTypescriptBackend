import { Router } from "express";
import {changeUserPasswordValidationMiddleware} from "../middlewares/changeUserPasswordValidationMiddleware";
import {authController as AuthController} from "../controllers/auth.controller";
import {changeUserRoleValidationMiddleware} from "../middlewares/changeUserRoleValidationMiddleware";
import {editUserValidationMiddleware} from "../middlewares/editUserValidationMiddleware";
import {signupUserValidationMiddleware} from "../middlewares/signupUserValidationMiddleware";
import {loginUserValidationMiddleware} from "../middlewares/loginUserValidationMiddleware";

const router = Router();

//----> Change-user-password end-point.
router.route("/change-password")
    .patch(changeUserPasswordValidationMiddleware, AuthController.changeUserPassword);

//----> Change-user-role end-point.
router.route("/change-role")
    .patch(changeUserRoleValidationMiddleware, AuthController.changeUserRole);

//----> Edit-user-profile end-point.
router.route("/edit-profile")
    .patch(editUserValidationMiddleware, AuthController.editUserProfile);

//----> Get current user end-point.
router.route("/me")
    .get(AuthController.getCurrentUser);

//----> Login user end-point.
router.route("/login")
    .post(loginUserValidationMiddleware, AuthController.loginUser);

//----> Logout user end-point.
router.route("/logout")
    .post(AuthController.logoutUser);

//----> Refresh user token end-point.
router.route("/refresh")
    .post(AuthController.refreshUserToken);

//----> Signup user end-point.
router.route("/signup")
    .post(signupUserValidationMiddleware, AuthController.signupUser);

export default router;