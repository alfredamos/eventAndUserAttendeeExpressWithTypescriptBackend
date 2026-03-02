import {Request, Response} from "express";
import {fromUserToUserDto, UserDto} from "../dto/user.dto";
import {Session} from "../models/session.model";
import {IAuthService} from "../repo/auth.repo";
import {ResponseMessage} from "../utils/responseMessage.util";
import {
    ChangeUserPassword,
    ChangeUserRole,
    EditUserProfile,
    LoginUser,
    SignupUser
} from "../validations/auth.validation";
import * as bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";
import {StatusCodes} from "http-status-codes";
import catchError from "http-errors"
import {prisma} from "../db/prisma";
import {fromEditUserToUser} from "../dto/fromEditUserToUser.dto";
import {TokenJwt} from "../models/TokenJwt.model";
import {Role, TokenType} from "../generated/prisma/enums";
import {AuthParam} from "../utils/authParam.util";
import {tokenService} from "./token.service";
import {Token} from "../generated/prisma/client";
import { v4 as uuidv4 } from "uuid";
import {fromSignupUserToUser} from "../dto/fromSignupUserToUser";

class AuthService implements IAuthService {
    async changeUserPassword(request: ChangeUserPassword): Promise<ResponseMessage> {
        //----> Check for password match.
        if (this.isPasswordNotMatch(request.newPassword, request.confirmPassword)){
            throw catchError(StatusCodes.BAD_REQUEST, 'Passwords do not match.');
        }

        //-----> Fetch the user from the database.
        const user = await this.getUserByEmail(request.email);

        //-----> Check for valid password.
        if (await this.isPasswordNotValid(request.password, user.password)){
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid password.');
        }

        //----> Hash the new password.
        const hashedPassword = await bcrypt.hash(request.newPassword, bcrypt.genSaltSync(12));

        //----> Update the user details.
        await prisma.user.update({where: {email: user.email}, data: {...user, password: hashedPassword}})

        //----> Send back the response.
        return new ResponseMessage('Password changed successfully.', 'success', StatusCodes.OK)

    }

    async changeUserRole(changeRole: ChangeUserRole, req: Request): Promise<ResponseMessage> {
        //----> Get user session.
        const session = this.getSession(req);

        //----> Check for admin role.
        if (session.role !== Role.Admin){
            throw catchError(StatusCodes.FORBIDDEN, 'You are not authorized to perform this action.');
        }

        //----> Fetch the user whose role is to be changed.
        const user = await this.getUserByEmail(changeRole.email);

        //----> Modify user role.
        const userRole = user.role === Role.User ? Role.Admin : Role.User;

        //----> Update the user role.
        await prisma.user.update({where: {email: user.email}, data: {...user, role: userRole}});

        //----> Send back the response.
        return new ResponseMessage('Role has been changed successfully!', 'success', StatusCodes.OK)

    }

    async editUserProfile(request: EditUserProfile): Promise<ResponseMessage> {
        //----> Fetch the user from the database.
        const user = await this.getUserByEmail(request.email);

        //-----> Check for valid password.
        if (await this.isPasswordNotValid(request.password, user.password)){
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid password.');
        }

        //----> Save the updated user in db.
        request.password = user.password;
        request.email = user.email;
        const userToEdit = fromEditUserToUser(request, user.id);
        await prisma.user.update({where: {email: request.email}, data: userToEdit});

        //----> Send back the response.
        return new ResponseMessage('User profile updated successfully.', 'success', StatusCodes.OK)

    }

    async getCurrentUser(req: Request): Promise<UserDto> {
        //----> Get user session.
        const session = this.getSession(req);

        //----> Fetch the user from the database.
        const user = await this.getUserByEmail(session.email);

        //----> Send back response.
        return fromUserToUserDto(user);
    }

    async loginUser(login: LoginUser, res: Response): Promise<Session> {
        //----> Fetch the user from the database.
        const user = await this.getUserByEmail(login.email);

        //----> Validate password.
        if (await this.isPasswordNotValid(login.password, user.password)){
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid credentials.');
        }

        //----> Generate JWT token.
        const tokenJwt = this.makeTokenJwt(user.id, user.name, user.email, user.role);

        //----> Generate access and refresh tokens and store them in cookies.
        return await this.generateTokensAndStoreInCookies(tokenJwt, res);
    }

    async logoutUser(req: Request, res: Response): Promise<Session> {
       //----> Get user session.
       const session = this.getSession(req);

       //----> Revoke all valid token objects in db.
       await tokenService.revokeValidTokensByUserId(session.id);

       //----> Delete all cookies
        this.deleteCookie(res, AuthParam.accessTokenName, AuthParam.accessTokenPath);
        this.deleteCookie(res, AuthParam.refreshTokenName, AuthParam.refreshTokenPath);

        //----> Send back the session.
        return this.emptySession();

    }

    async refreshToken(req: Request, res: Response): Promise<Session> {
        //----> Get a refresh token from the request.
       const refreshToken = req.cookies['refreshToken'] as string;

       //----> Check for null refresh token.
       if (!refreshToken){
           throw catchError(StatusCodes.UNAUTHORIZED, 'Refresh token not found.');
       }

       //----> Validate the refresh token.
       const tokenJwt = this.validateUserToken(refreshToken);

        //----> Generate access and refresh tokens and store them in cookies.
        return await this.generateTokensAndStoreInCookies(tokenJwt, res);
    }

    async signupUser(request: SignupUser): Promise<ResponseMessage> {
        //----> Check for password match.
        if (this.isPasswordNotMatch(request.password, request.confirmPassword)){
            throw catchError(StatusCodes.BAD_REQUEST, 'Passwords do not match.');
        }

        //----> Check for existing user.
        const existingUser = await prisma.user.findUnique({where: {email: request.email}});
        if (existingUser){
            throw catchError(StatusCodes.BAD_REQUEST, 'User already exists.');
        }

        //----> Hash the password and Save the new user in db.
        request.password = await bcrypt.hash(request.password, bcrypt.genSaltSync(12));
        const newUser = fromSignupUserToUser(request);
        await prisma.user.create({data: {...newUser}});

        //----> Send back the response.
        return new ResponseMessage('Signup is successfully.', 'success', StatusCodes.OK)

    }

    public getSession(req: Request): Session {
        //----> Get an access token from the request.
        const accessToken = req.cookies['accessToken'] as string;

        //----> Check for null access token.
        if (!accessToken){
            throw catchError(StatusCodes.UNAUTHORIZED, 'Access token not found.');
        }

        //----> Validate the access token.
        const tokenJwt = this.validateUserToken(accessToken);

        //----> Send back the session.
        return {...tokenJwt, accessToken, isAdmin: tokenJwt.role === Role.Admin, isLoggedIn: !!tokenJwt};

    }

    private isPasswordNotMatch(passwordOne: string, passwordTwo: string): boolean {
        return passwordOne.normalize() !== passwordTwo.normalize();
    }

    private async isPasswordNotValid(rawPassword: string, encodedPassword: string) {
        return !await bcrypt.compare(rawPassword, encodedPassword);
    }

    private async getUserByEmail(email: string) {
        //----> Fetch the user from the database.
        const user = await prisma.user.findUnique({where: {email: email}});

        //----> Check for null user
        if (!user){
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid credentials.');
        }

        //----> Send back the user.
        return user;
    }

    private validateUserToken(token: string) : TokenJwt {
        //----> Check for null token.
        if (!token){
            throw catchError(StatusCodes.UNAUTHORIZED, 'Token not found.');
        }

        //----> Decode the token.
        const tokenJwt = jwt.verify(token, process.env.JWT_TOKEN_KEY as string) as TokenJwt;

        //----> Check for null token.
        if (!tokenJwt){
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid token.');
        }

        //----> Send back the user.
        return tokenJwt;
    }

    private async generateTokensAndStoreInCookies(tokenJwt: TokenJwt, res: Response) {
        //----> Revoke all valid token objects in db.
        await tokenService.revokeValidTokensByUserId(tokenJwt.id);

        //----> Generate an access token and store it in a cookie.
        const accessToken = await this.generateAccessToken(tokenJwt.id, tokenJwt.name, tokenJwt.email, tokenJwt.role, AuthParam.accessTokenExpiresIn);
        this.setCookie(res, AuthParam.accessTokenName, accessToken, AuthParam.accessTokenPath, AuthParam.accessTokenExpiresIn);

        //----> Generate a refresh token and store it in a cookie.
        const refreshToken = await this.generateRefreshToken(tokenJwt.id, tokenJwt.name, tokenJwt.email, tokenJwt.role, AuthParam.refreshTokenExpiresIn);
        this.setCookie(res, AuthParam.refreshTokenName, refreshToken, AuthParam.refreshTokenPath, AuthParam.refreshTokenExpiresIn);

        //----> Save the new token object in db.
        const tokenObj = this.makeTokenObject(accessToken, refreshToken, tokenJwt.id);
        await tokenService.createToken(tokenObj);

        //----> Make a session object and send back the session.
        return this.makeSession(tokenJwt, accessToken);
    }

    private makeSession(tokenJwt: TokenJwt, accessToken: string) : Session {
        return {...tokenJwt, accessToken, isAdmin: tokenJwt.role === Role.Admin, isLoggedIn: !!tokenJwt};
    }

    private async generateAccessToken(id: string, name: string, email: string, role: Role, expiresIn: number)  {
        return this.generateToken(id, name, email, role, expiresIn);
    }

   private async generateRefreshToken(id: string, name: string, email: string, role: Role, expiresIn: number)  {
        return this.generateToken(id, name, email, role, expiresIn);
   }

    private async generateToken(id: string, name: string, email: string, role: Role, expiresIn: number)  {
        //----> Generate JWT token.
        const token = jwt.sign({id, name, email, role}, process.env.JWT_TOKEN_KEY as string, {expiresIn});

        //----> Check for null token.
        if (!token){
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid token.');
        }

        //----> Send back the token.
        return token;
    }

    private makeTokenJwt(id: string, name: string, email: string, role: Role) {
        return {id, name, email, role};
    }

    private deleteCookie(res: Response, cookieName: string, cookiePath: string) {
        res.clearCookie(cookieName, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: cookiePath
        });
    }

    private setCookie(res: Response, cookieName: string, cookieValue: string, cookiePath: string, cookieExpiresIn: number) {
        res.cookie(cookieName, cookieValue, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: cookieExpiresIn * 1000,
            path: cookiePath
        });
    }

    private emptySession() : Session{
        return {
            id: "",
            name: "",
            email: "",
            role: Role.User,
            accessToken: "",
            isAdmin: false,
            isLoggedIn: false
        }
    }

    private makeTokenObject(accessToken: string, refreshToken: string, userId: string): Token{
        return {
            id: uuidv4(),
            accessToken,
            refreshToken,
            tokenType: TokenType.Bearer,
            revoked: false,
            expired: false,
            userId,
            createdAt: new Date(),
            updatedAt: new Date()
        }
    }

}

export const authService = new AuthService();