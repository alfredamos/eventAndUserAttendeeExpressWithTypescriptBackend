import {
    ChangeUserPassword,
    ChangeUserRole,
    EditUserProfile,
    LoginUser,
    SignupUser
} from "../validations/auth.validation";
import {ResponseMessage} from "../utils/responseMessage.util";
import {UserDto} from "../dto/user.dto";
import {Request, Response} from "express";
import {Session} from "../models/session.model";

export interface AuthServiceInt{
    changeUserPassword(changePassword: ChangeUserPassword): Promise<ResponseMessage>;
    changeUserRole(changeRole: ChangeUserRole, req: Request): Promise<ResponseMessage>;
    editUserProfile(editProfile: EditUserProfile): Promise<ResponseMessage>;
    getCurrentUser(req: Request): Promise<UserDto>;
    loginUser(login: LoginUser, res: Response): Promise<Session>;
    logoutUser(req:Request, res: Response): Promise<Session>;
    refreshToken(req: Request, res: Response): Promise<Session>;
    signupUser(signup: SignupUser): Promise<ResponseMessage>;
}
