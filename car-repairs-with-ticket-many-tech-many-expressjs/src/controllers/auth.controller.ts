import {authService as authServiceProvider} from "../services/auth.service";
import {Request, Response} from "express";
import {
    ChangeUserPassword,
    changeUserPasswordSchema,
    ChangeUserRole,
    changeUserRoleSchema, editProfileUserSchema, EditUserProfile, LoginUser, loginUserSchema, SignupUser,
    signupUserSchema
} from "../validations/auth.validation";
import {validateWithZodSchema} from "../validations/zodShema.validation";
import {StatusCodes} from "http-status-codes";
import {IAuthService} from "../services/IAuth.service";

class AuthController {
    constructor(private authService: IAuthService) {}

    changeUserPassword = async (request: Request, response: Response) => {
        //----> Get the input data from the request body
        const changeUserPassword = request.body as ChangeUserPassword;

        //----> Validate the input data.
        const data = validateWithZodSchema(changeUserPasswordSchema, changeUserPassword);

        //----> Call the service method to change the user password.
        const result = await this.authService.changeUserPassword(data);

        //----> Return the response
        response.status(result.statusCode).json(result);
    }

    changeUserRole = async (request: Request, response: Response) => {
        //----> Get the input data from the request body
        const changeUserRole = request.body as ChangeUserRole;

        //----> Validate the input data.
        const data = validateWithZodSchema(changeUserRoleSchema, changeUserRole);

        //----> Call the service method to change the user role.
        const result = await this.authService.changeUserRole(data, request);

        //----> Return the response
        response.status(result.statusCode).json(result);
    }

    editUserProfile = async (request: Request, response: Response) => {
        //----> Get the input data from the request body
        const editUserProfile = request.body as EditUserProfile;

        //----> Validate the input data.
        const data = validateWithZodSchema(editProfileUserSchema, editUserProfile);

        //----> Call the service method to edit the user profile.
        const result = await this.authService.editUserProfile(data);

        //----> Return the response
        response.status(result.statusCode).json(result);
    }

    getCurrentUser = async (request: Request, response: Response) => {
        //----> Call the service method to fetch the current user.
        const result = await this.authService.getCurrentUser(request);

        //----> Return the response
        response.status(StatusCodes.OK).json(result);
    }

    loginUser = async (request: Request, response: Response) => {
        //----> Get the input data from the request body
        const loginUser = request.body as LoginUser;

        //----> Validate the input data.
        const data = validateWithZodSchema(loginUserSchema, loginUser);

        //----> Call the service method to log in the user.
        const result = await this.authService.loginUser(data, response);

        //----> Return the response
        response.status(StatusCodes.OK).json(result);
    }

    logoutUser = async (request: Request, response: Response) => {
        //----> Call the service method to log out the user.
        const result = await this.authService.logoutUser(request, response);

        //----> Return the response
        response.status(StatusCodes.OK).json(result);
    }

    refreshUserToken = async (request: Request, response: Response) => {
        //----> Call the service method to refresh the user token.
        const result = await this.authService.refreshUserToken(request, response);

        //----> Return the response
        response.status(StatusCodes.OK).json(result);
    }

    signupUser = async (request: Request, response: Response)=> {
        //----> Get the input data from the request body
        const signupUser = request.body as SignupUser;

        //----> Validate the input data.
        const data = validateWithZodSchema(signupUserSchema, signupUser);

        //----> Call the service method to register a new user.
        const result = await this.authService.signupUser(data);

        //----> Return the response
        response.status(result.statusCode).json(result);
    }
}

export const authController = new AuthController(authServiceProvider);