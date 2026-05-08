import { fromUserToUserDto } from "../dto/user.dto";
import { ResponseMessage } from "../utils/responseMessage.util";
import * as bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
import catchError from "http-errors";
import { prisma } from "../db/prisma";
import { fromEditUserToUser } from "../dto/fromEditUserToUser.dto";
import { Role, TokenType } from "../generated/prisma/enums";
import { AuthParam } from "../utils/authParam.util";
import { tokenService } from "./token.service";
import { v4 as uuidv4 } from "uuid";
import { fromSignupUserToUser } from "../dto/fromSignupUserToUser";
class AuthService {
    async changeUserPassword(request) {
        //----> Check for password match.
        if (this.isPasswordNotMatch(request.newPassword, request.confirmPassword)) {
            throw catchError(StatusCodes.BAD_REQUEST, 'Passwords do not match.');
        }
        //-----> Fetch the user from the database.
        const user = await this.getUserByEmail(request.email);
        //-----> Check for valid password.
        if (await this.isPasswordNotValid(request.password, user.password)) {
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid password.');
        }
        //----> Hash the new password.
        const hashedPassword = await bcrypt.hash(request.newPassword, bcrypt.genSaltSync(12));
        //----> Update the user details.
        await prisma.user.update({ where: { email: user.email }, data: { ...user, password: hashedPassword } });
        //----> Send back the response.
        return new ResponseMessage('Password changed successfully.', 'success', StatusCodes.OK);
    }
    async changeUserRole(changeRole, req) {
        //----> Get user session.
        const session = this.getSession(req);
        //----> Check for admin role.
        if (session.role !== Role.Admin) {
            throw catchError(StatusCodes.FORBIDDEN, 'You are not authorized to perform this action.');
        }
        //----> Fetch the user whose role is to be changed.
        const user = await this.getUserByEmail(changeRole.email);
        //----> Modify user role.
        const userRole = user.role === Role.User ? Role.Admin : Role.User;
        //----> Update the user role.
        await prisma.user.update({ where: { email: user.email }, data: { ...user, role: userRole } });
        //----> Send back the response.
        return new ResponseMessage('Role has been changed successfully!', 'success', StatusCodes.OK);
    }
    async editUserProfile(request) {
        //----> Fetch the user from the database.
        const user = await this.getUserByEmail(request.email);
        //-----> Check for valid password.
        if (await this.isPasswordNotValid(request.password, user.password)) {
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid password.');
        }
        //----> Save the updated user in db.
        request.password = user.password;
        request.email = user.email;
        const userToEdit = fromEditUserToUser(request, user.id);
        await prisma.user.update({ where: { email: request.email }, data: userToEdit });
        //----> Send back the response.
        return new ResponseMessage('User profile updated successfully.', 'success', StatusCodes.OK);
    }
    async getCurrentUser(req) {
        //----> Get user session.
        const session = this.getSession(req);
        //----> Fetch the user from the database.
        const user = await this.getUserByEmail(session.email);
        //----> Send back response.
        return fromUserToUserDto(user);
    }
    async loginUser(login, res) {
        //----> Fetch the user from the database.
        const user = await this.getUserByEmail(login.email);
        //----> Validate password.
        if (await this.isPasswordNotValid(login.password, user.password)) {
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid credentials.');
        }
        //----> Generate JWT token.
        const tokenJwt = this.makeTokenJwt(user.id, user.name, user.email, user.role);
        //----> Generate access and refresh tokens and store them in cookies.
        return await this.generateTokensAndStoreInCookies(tokenJwt, res);
    }
    async logoutUser(req, res) {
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
    async refreshToken(req, res) {
        //----> Get a refresh token from the request.
        const refreshToken = req.cookies['refreshToken'];
        //----> Check for null refresh token.
        if (!refreshToken) {
            throw catchError(StatusCodes.UNAUTHORIZED, 'Refresh token not found.');
        }
        //----> Validate the refresh token.
        const tokenJwt = this.validateUserToken(refreshToken);
        //----> Generate access and refresh tokens and store them in cookies.
        return await this.generateTokensAndStoreInCookies(tokenJwt, res);
    }
    async signupUser(request) {
        //----> Check for password match.
        if (this.isPasswordNotMatch(request.password, request.confirmPassword)) {
            throw catchError(StatusCodes.BAD_REQUEST, 'Passwords do not match.');
        }
        //----> Check for existing user.
        const existingUser = await prisma.user.findUnique({ where: { email: request.email } });
        if (existingUser) {
            throw catchError(StatusCodes.BAD_REQUEST, 'User already exists.');
        }
        //----> Hash the password and Save the new user in db.
        request.password = await bcrypt.hash(request.password, bcrypt.genSaltSync(12));
        const newUser = fromSignupUserToUser(request);
        await prisma.user.create({ data: { ...newUser } });
        //----> Send back the response.
        return new ResponseMessage('Signup is successfully.', 'success', StatusCodes.OK);
    }
    getSession(req) {
        //----> Get an access token from the request.
        const accessToken = req.cookies['accessToken'];
        //----> Check for null access token.
        if (!accessToken) {
            throw catchError(StatusCodes.UNAUTHORIZED, 'Access token not found.');
        }
        //----> Validate the access token.
        const tokenJwt = this.validateUserToken(accessToken);
        //----> Send back the session.
        return { ...tokenJwt, accessToken, isAdmin: tokenJwt.role === Role.Admin, isLoggedIn: !!tokenJwt };
    }
    isPasswordNotMatch(passwordOne, passwordTwo) {
        return passwordOne.normalize() !== passwordTwo.normalize();
    }
    async isPasswordNotValid(rawPassword, encodedPassword) {
        return !await bcrypt.compare(rawPassword, encodedPassword);
    }
    async getUserByEmail(email) {
        //----> Fetch the user from the database.
        const user = await prisma.user.findUnique({ where: { email: email } });
        //----> Check for null user
        if (!user) {
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid credentials.');
        }
        //----> Send back the user.
        return user;
    }
    validateUserToken(token) {
        //----> Check for null token.
        if (!token) {
            throw catchError(StatusCodes.UNAUTHORIZED, 'Token not found.');
        }
        //----> Decode the token.
        const tokenJwt = jwt.verify(token, process.env.JWT_TOKEN_KEY);
        //----> Check for null token.
        if (!tokenJwt) {
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid token.');
        }
        //----> Send back the user.
        return tokenJwt;
    }
    async generateTokensAndStoreInCookies(tokenJwt, res) {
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
    makeSession(tokenJwt, accessToken) {
        return { ...tokenJwt, accessToken, isAdmin: tokenJwt.role === Role.Admin, isLoggedIn: !!tokenJwt };
    }
    async generateAccessToken(id, name, email, role, expiresIn) {
        return this.generateToken(id, name, email, role, expiresIn);
    }
    async generateRefreshToken(id, name, email, role, expiresIn) {
        return this.generateToken(id, name, email, role, expiresIn);
    }
    async generateToken(id, name, email, role, expiresIn) {
        //----> Generate JWT token.
        const token = jwt.sign({ id, name, email, role }, process.env.JWT_TOKEN_KEY, { expiresIn });
        //----> Check for null token.
        if (!token) {
            throw catchError(StatusCodes.UNAUTHORIZED, 'Invalid token.');
        }
        //----> Send back the token.
        return token;
    }
    makeTokenJwt(id, name, email, role) {
        return { id, name, email, role };
    }
    deleteCookie(res, cookieName, cookiePath) {
        res.clearCookie(cookieName, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: cookiePath
        });
    }
    setCookie(res, cookieName, cookieValue, cookiePath, cookieExpiresIn) {
        res.cookie(cookieName, cookieValue, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: cookieExpiresIn * 1000,
            path: cookiePath
        });
    }
    emptySession() {
        return {
            id: "",
            name: "",
            email: "",
            role: Role.User,
            accessToken: "",
            isAdmin: false,
            isLoggedIn: false
        };
    }
    makeTokenObject(accessToken, refreshToken, userId) {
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
        };
    }
}
export const authService = new AuthService();
//# sourceMappingURL=auth.service.js.map