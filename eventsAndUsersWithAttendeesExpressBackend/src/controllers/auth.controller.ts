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
import {IAuthService} from "../repo/auth.repo";

class AuthController {
    constructor(public iAuthService: IAuthService) {}

    changeUserPassword = async (req: Request, res: Response)=> {
        //----> Retrieve changeUserPassword payload from the request body.
        const changeUserPassword = req.body as ChangeUserPassword;

        //----> Change the user password.
        const response = await this.iAuthService.changeUserPassword(changeUserPassword);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    changeUserRole = async (req: Request, res: Response) => {
        //----> Retrieve changeUserRole payload from the request body.
        const changeUserRole = req.body as ChangeUserRole;

        //----> Change the user role.
        const response = await this.iAuthService.changeUserRole(changeUserRole, req);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    editUserProfile = async (req: Request, res: Response) => {
        //----> Retrieve editUserProfile payload from the request body.
        const editUserProfile = req.body as EditUserProfile;

        //----> Edit the user profile.
        const response = await this.iAuthService.editUserProfile(editUserProfile);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    getCurrentUser = async (req: Request, res: Response) => {
        //----> Retrieve the current user.
        const currentUser = await this.iAuthService.getCurrentUser(req);

        //----> Send the current user back to the client.
        res.status(StatusCodes.OK).json(currentUser);
    }

    loginUser = async (req: Request, res: Response) => {
        //----> Retrieve loginUser payload from the request body.
        const loginUser = req.body as LoginUser;

        //----> Login the user.
        const response = await this.iAuthService.loginUser(loginUser, res);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    logoutUser = async (req: Request, res: Response) => {
        //----> Logout the user.
        const response = await this.iAuthService.logoutUser(req, res);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    refreshUserToken = async (req: Request, res: Response) => {
        //----> Refresh the user token.
        const response = await this.iAuthService.refreshToken(req, res);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }

    signupUser = async (req: Request, res: Response) => {
        //----> Retrieve signupUser payload from the request body.
        const signupUser = req.body as SignupUser;

        //----> Signup the new user.
        const response = await this.iAuthService.signupUser(signupUser);

        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }
}

export const authController = new AuthController(authService);