import {Request, Response} from "express";
import {
    ChangeUserPassword,
    ChangeUserRole,
    EditUserProfile,
    LoginUser,
    SignupUser
} from "../validations/auth.validation";
import {authService} from "../services/auth.service";
import {StatusCodes} from "http-status-codes";

export class AuthController {
    static async changeUserPassword(req: Request, res: Response) {
        //----> Retrieve changeUserPassword payload from the request body.
        const changeUserPassword = req.body as ChangeUserPassword;

        //----> Change the user password.
        const response = await authService.changeUserPassword(changeUserPassword);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    static async changeUserRole(req: Request, res: Response) {
        //----> Retrieve changeUserRole payload from the request body.
        const changeUserRole = req.body as ChangeUserRole;

        //----> Change the user role.
        const response = await authService.changeUserRole(changeUserRole, req);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    static async editUserProfile(req: Request, res: Response) {
        //----> Retrieve editUserProfile payload from the request body.
        const editUserProfile = req.body as EditUserProfile;

        //----> Edit the user profile.
        const response = await authService.editUserProfile(editUserProfile);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    static async getCurrentUser(req: Request, res: Response) {
        //----> Retrieve the current user.
        const currentUser = await authService.getCurrentUser(req);

        //----> Send the current user back to the client.
        res.status(StatusCodes.OK).json(currentUser);
    }

    static async loginUser(req: Request, res: Response) {
        //----> Retrieve loginUser payload from the request body.
        const loginUser = req.body as LoginUser;

        //----> Login the user.
        const response = await authService.loginUser(loginUser, res);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    static async logoutUser(req: Request, res: Response) {
        //----> Logout the user.
        const response = await authService.logoutUser(req, res);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    static async refreshUserToken(req: Request, res: Response) {
        //----> Refresh the user token.
        const response = await authService.refreshToken(req, res);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    static async signupUser(req: Request, res: Response) {
        //----> Retrieve signupUser payload from the request body.
        const signupUser = req.body as SignupUser;

        //----> Signup the new user.
        const response = await authService.signupUser(signupUser);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }
}