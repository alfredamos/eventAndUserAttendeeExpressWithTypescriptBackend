import {IAuthService} from "./IAuth.service";
import {Request, Response} from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {prisma} from "../db/prisma.db"
import {
    ChangeUserPassword,
    ChangeUserRole,
    EditUserProfile,
    LoginUser,
    SignupUser
} from "../validations/auth.validation";
import {ResponseMessage} from "../utils/responseMessage";
import {fromUserToUserDto, UserDto} from "../models/userDto.model";
import {UserSession} from "../models/UserSession.model";
import {TokenJwt} from "../models/tokenJwt.model";
import catchError from "http-errors";
import {StatusCodes} from "http-status-codes";
import {fromEditUserToUser} from "../utils/fromEditUserProfileToUser";
import {fromSignupUserToUser} from "../utils/fromSignupUserToUser";
import {Role, TokenType} from "../generated/prisma/enums";
import {User} from "../generated/prisma/client";
import {TokenUncheckedCreateInput} from "../generated/prisma/models/Token";
import {emptyTokenJwt} from "../utils/emptyTokenJwt";
import {CookieParam} from "../utils/cookieParam.util";
import {emptyUserSession} from "../utils/emptyUserSession";
import {AuthParam} from "../utils/authParam.util";
import {tokenService} from "./token.service";
import {JwtPayload} from "../models/jwtPayload.model";
import {ITokenService} from "./IToken.service";

class AuthService implements IAuthService{
    constructor(public tokenService: ITokenService) {}

    async changeUserPassword(request: ChangeUserPassword): Promise<ResponseMessage> {
        //----> Check for password match.
        if (this.passwordNotMatch(request.confirmPassword, request.newPassword)) {
            return new ResponseMessage("Invalid credentials!", "fail", StatusCodes.BAD_REQUEST);
        }

        //----> Check for existence of user.
        const user = await this.getUserByEmail(request.email);

        //----> Check for valid password.
        if (await this.passwordNotValid(request.password, user.password)) {
            return new ResponseMessage("Invalid credentials!", "fail", StatusCodes.UNAUTHORIZED);
        }

        //----> Hash the new password.
        const hashedPassword = await this.hashPassword(request.newPassword);

        //----> Save the changes in db.
        await prisma.user.update({where: {email : request.email}, data: { ...user, password: hashedPassword}});

        //----> Return success message.
        return new ResponseMessage("Password changed successfully!", "success", StatusCodes.OK);
    }

    async changeUserRole(userRole: ChangeUserRole, request: Request): Promise<ResponseMessage> {
        //----> Get user session.
        const session = this.getUserSession(request);

        //----> Check for null session.
        if (!session) throw catchError(StatusCodes.FORBIDDEN, "You are not permitted to perform this action!");

        //----> Check for existence of user.
        const user = await this.getUserByEmail(userRole.email);

        //----> Change the user role.
        const role = user.role === Role.Admin ? Role.User : Role.Admin;

        //----> Update the user role in db.
        await prisma.user.update({where: {email: userRole.email}, data: {...user, role}});

        //----> Return success message.
        return new ResponseMessage("Role changed successfully!", "success", StatusCodes.OK);
    }

    async editUserProfile(request: EditUserProfile): Promise<ResponseMessage> {
        //----> Check for existence of user.
        const user = await this.getUserByEmail(request.email);

        //----> Check for valid password.
        if (await this.passwordNotValid(request.password, user.password)) {
            return new ResponseMessage("Invalid credentials!", "fail", StatusCodes.UNAUTHORIZED);
        }

        //----> Map edit profile request to user model.
        request.password = user.password;
        const userToEdit = fromEditUserToUser(request, user.id);

        //----> Save the changes in db.
        await prisma.user.update({where: {email: request.email}, data: { ...userToEdit}});

        //----> Return success message.
        return new ResponseMessage("Profile updated successfully!", "success", StatusCodes.OK);
    }

    async getCurrentUser(request: Request): Promise<UserDto> {
        //----> Get user session.
        const session = this.getUserSession(request);

        //----> Check for null session.
        if (!session) return new UserDto();

        //----> Get the user from the db.
        const user = await prisma.user.findUnique({where: {id: session.id}});

        //----> Send back response.
        return fromUserToUserDto(user as User);
    }

    getUserSession(request: Request): UserSession {
        //----> Retrieve the access token from the cookie.
        const accessToken = this.getCookie(request, CookieParam.accessTokenName);

        //----> Check for null access token.
        if (!accessToken) return emptyUserSession;

        //----> Validate the access token.
        const tokenJwt = this.validateToken(accessToken);

        //----> Check for null or expired tokenJwt.
        if (!tokenJwt) return emptyUserSession;

        //----> Make user session.
        return this.makeUserSession(tokenJwt, accessToken);
    }

    async loginUser(loginUser: LoginUser, response: Response): Promise<UserSession> {
        //----> Check for existence of user.
        const user = await this.getUserByEmail(loginUser.email);

        //----> Check for valid password.
        if (await this.passwordNotValid(loginUser.password, user.password)) {
            throw catchError(StatusCodes.UNAUTHORIZED, "Invalid credentials!");
        }

        //----> Make tokenJwt from user.
        const tokenJwt = this.makeTokenJwtFromUser(user);

        //----> Generate tokens and store them in cookies.
        return await this.generateTokensAndCookies(tokenJwt, response);
    }

    async logoutUser(request: Request, response: Response): Promise<UserSession> {
        //----> Delete the cookies.
        this.deleteCookie(response, CookieParam.accessTokenName, CookieParam.accessTokenPath);
        this.deleteCookie(response, CookieParam.refreshTokenName, CookieParam.refreshTokenPath);

        //----> Get the user session.
        const session = this.getUserSession(request);

        //----> Check for null session.
        if (!session) throw catchError(StatusCodes.FORBIDDEN, "You are not permitted to perform this action!");

        //----> Revoke all valid tokens.
        await this.tokenService.revokeValidTokensByUserId(session.id);

        //----> Send back response.
        return emptyUserSession;
    }


    async refreshUserToken(request: Request, response: Response): Promise<UserSession> {
        //----> Retrieve the refresh-token.
        const refreshToken = this.getCookie(request, CookieParam.refreshTokenName);

        //----> Check for null refresh-token.
        if (!refreshToken) throw catchError(StatusCodes.UNAUTHORIZED, "Refresh token not found!");

        //----> Validate the refresh-token.
        const tokenJwt = this.validateToken(refreshToken);

        //----> Check for null or expired tokenJwt.
        if (!tokenJwt) throw catchError(StatusCodes.UNAUTHORIZED, "Refresh token is invalid or expired!");

        //----> Generate tokens and store them in cookies.
        return await this.generateTokensAndCookies(tokenJwt, response);
    }

    async signupUser(signupUser: SignupUser): Promise<ResponseMessage> {
        //----> Check for password match.
        if (this.passwordNotMatch(signupUser.confirmPassword, signupUser.password)) {
            return new ResponseMessage("Invalid credentials!", "fail", StatusCodes.BAD_REQUEST);
        }

        //----> Check for existence of user.
        const user = await prisma.user.findUnique({where: {email: signupUser.email}});
        if (user){
            return new ResponseMessage("Invalid credential!", "fail", StatusCodes.UNAUTHORIZED);
        }

        //----> Hash the password.
        signupUser.password = await this.hashPassword(signupUser.password);

        //----> Map signup request to user model.
        const userToCreate = fromSignupUserToUser(signupUser);

        //----> Insert the user in db.
        await prisma.user.create({data: {...userToCreate}});

        //----> Send back success message.
        return new ResponseMessage("User created successfully!", "success", StatusCodes.CREATED);
    }

    private async generateTokensAndCookies(tokenJwt: TokenJwt, response: Response){
        //----> Invalidate all valid token objects.
        await this.tokenService.revokeValidTokensByUserId(tokenJwt.id);

        //----> Generate access-token and store in cookie.
        const accessToken = await this.generateToken(tokenJwt, AuthParam.accessTokenExpiresIn);
        this.setCookie(response, CookieParam.accessTokenName, accessToken, CookieParam.accessTokenPath, CookieParam.accessTokenExpiresIn);

        //----> Generate refresh-token and store in db.
        const refreshToken = await this.generateToken(tokenJwt, AuthParam.refreshTokenExpiresIn);
        this.setCookie(response, CookieParam.refreshTokenName, refreshToken, CookieParam.refreshTokenPath, CookieParam.refreshTokenExpiresIn);

        //----> Make a token object and store it in token db.
        const tokenObj = this.makeTokenObject(accessToken, refreshToken, tokenJwt.id);
        await this.tokenService.createToken(tokenObj);

        //----> Make a user session and send back response.
        return this.makeUserSession(tokenJwt, accessToken);
    }

    private async hashPassword(password: string): Promise<string> {
        return await bcrypt.hash(password, 12);
    }

    private async passwordNotValid(password: string, hash: string): Promise<boolean> {
        return !await bcrypt.compare(password, hash);
    }

    private passwordNotMatch(passwordOne: string, passwordTwo: string): boolean {
        return passwordOne.normalize() !== passwordTwo;
    }

    private async getUserByEmail(email: string) {
        //----> Fetch the user by email
        const user = await prisma.user.findUnique({
            where: {email}
        });

        //----> If user not found, return null
        if (!user) throw catchError(StatusCodes.NOT_FOUND, "User not found in db!");

        //----> Return the user
        return user;
    }

    private deleteCookie(response: Response, cookieName: string, cookiePath: string) {
        this.setCookie(response, cookieName, "", cookiePath, 0)
    }

    private getCookie(req: Request, cookieName: string): string{
        //----> Get the cookie
        const cookie = req.cookies[cookieName] as string;

        //----> Check for null cookie.
        if (!cookie) return "";

        //----> Send back the cookie
        return cookie;
    }

    private setCookie(response: Response, cookieName: string, cookieValue: string, cookiePath: string, cookieExpiresIn: number) {
        //----> Set cookie.
        response.cookie(cookieName, cookieValue, {
            httpOnly: true,
            path: cookiePath,
            maxAge: cookieExpiresIn,
            secure: process.env.NODE_ENV === "production",
        })
    }

    private async generateToken(tokenJwt: TokenJwt, expiresIn: number): Promise<string> {
        return jwt.sign(tokenJwt, process.env.JWT_TOKEN_KEY!, {expiresIn});
    }

    private validateToken(token: string): TokenJwt {
        //----> Check for null token.
        if (!token) return emptyTokenJwt;

        //----> Validate token
        const jwtPayload = jwt.verify(token, process.env.JWT_TOKEN_KEY!) as JwtPayload;

        //----> Check for null jwtPayload or expired token.
        if (!jwtPayload || jwtPayload.expiration < Date.now()) return emptyTokenJwt;

        //----> Get token tokenJwt from JwtPayload.
        const tokenJwt = this.makeTokenJwtFromJwtPayload(jwtPayload);

        //----> Check for null or expired tokenJwt.
        if (!tokenJwt) return emptyTokenJwt;

        //----> Send back response.
        return tokenJwt;
    }

    private makeTokenJwtFromUser(user: User): TokenJwt{
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            userType: user.userType,
        }
    }

    private makeTokenJwtFromJwtPayload(payload: JwtPayload): TokenJwt {
        return {
            id: payload.id,
            name: payload.name,
            email: payload.email,
            role: payload.role,
            userType: payload.userType
        }
    }

    private makeUserSession(tokenJwt: TokenJwt, accessToken: string): UserSession{
        return {
            ...tokenJwt,
            accessToken,
            isLoggedIn: !!tokenJwt,
            isAdmin: tokenJwt.role === Role.Admin
        }
    }

    private makeTokenObject(accessToken: string, refreshToken: string, userId: string): TokenUncheckedCreateInput {
        return {
            accessToken,
            refreshToken,
            tokenType: TokenType.Bearer,
            expired: false,
            revoked: false,
            userId
        }
    }

}

export const authService = new AuthService(tokenService);