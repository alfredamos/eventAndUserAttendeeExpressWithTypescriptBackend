import { Token, Prisma } from "../generated/prisma/client";
import {ITokenService} from "../repo/token.repo";
import {prisma} from "../db/prisma";
import catchError from "http-errors";
import {StatusCodes} from "http-status-codes";

class TokenService implements ITokenService {
    async createToken(token: Token) {
        const tokenObj = await prisma.token.create({data: token});

        //----> Check for null token object.
        if (!tokenObj){
            throw catchError(StatusCodes.INTERNAL_SERVER_ERROR, 'Token object cannot be created.');
        }
    }

    async deleteAllInvalidTokens(): Promise<void> {
        //----> Delete all expired and revoked tokens.
        const deleted = await prisma.token.deleteMany({where: {expired: true, revoked: true}});

        //----> Check for null count.
        if (!deleted.count || deleted.count === 0){
            throw catchError(StatusCodes.NOT_FOUND, 'Invalid tokens cannot be deleted.');
        }
    }

    async deleteInvalidTokensByUserId(userId: string): Promise<void> {
        //----> Delete all expired and revoked tokens.
        const deleted = await prisma.token.deleteMany({where: {userId, expired: true, revoked: true}});

        //----> Check for null count.
        if (!deleted.count || deleted.count === 0){
            throw catchError(StatusCodes.NOT_FOUND, 'Invalid tokens cannot be deleted.');
        }
    }

    async revokeValidTokensByUserId(userId: string): Promise<void> {
        console.log("revokeValidTokensByUserId, userId : ", userId);
        //----> Revoke all valid token objects in db.
        await prisma.token.updateMany({where: {userId, revoked: false, expired: false}, data: {revoked: true, expired: true}});

        // //----> Check for null count.
        // if (!updated.count || updated.count === 0){
        //     throw catchError(StatusCodes.NOT_FOUND, 'Invalid tokens cannot be revoked.');
        // }
    }

}

export const tokenService = new TokenService();