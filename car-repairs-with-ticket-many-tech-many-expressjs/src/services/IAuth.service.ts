import {
    ChangeUserPassword,
    ChangeUserRole,
    EditUserProfile,
    LoginUser,
    SignupUser
} from "../validations/auth.validation";
import {ResponseMessage} from "../utils/responseMessage";
import {Request, Response} from "express";
import {UserSession} from "../models/UserSession.model";
import {UserDto} from "../models/userDto.model";

export interface IAuthService {
    changeUserPassword(request: ChangeUserPassword): Promise<ResponseMessage>;
    changeUserRole(userRole: ChangeUserRole, request: Request): Promise<ResponseMessage>;
    editUserProfile(request: EditUserProfile): Promise<ResponseMessage>;
    getCurrentUser(request: Request): Promise<UserDto>;
    getUserSession(request: Request): UserSession;
    loginUser(loginUser: LoginUser, response: Response): Promise<UserSession>;
    logoutUser(request: Request, response: Response): Promise<UserSession>;
    refreshUserToken(request: Request, response: Response): Promise<UserSession>;
    signupUser(signupUser: SignupUser): Promise<ResponseMessage>;
}