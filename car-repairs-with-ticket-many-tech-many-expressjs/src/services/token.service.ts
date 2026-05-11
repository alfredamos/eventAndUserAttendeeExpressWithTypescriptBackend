import {TokenUncheckedCreateInput} from "../generated/prisma/models";
import {ResponseMessage} from "../utils/responseMessage";
import {ITokenService} from "./IToken.service";
import {prisma} from "../db/prisma.db";
import {StatusCodes} from "http-status-codes";

export class TokenService implements ITokenService {
    async createToken(token: TokenUncheckedCreateInput): Promise<ResponseMessage> {
      //----> store token in database
        await prisma.token.create({data: token});

        //----> Send success response.
        return new ResponseMessage("Token created successfully", "success", StatusCodes.CREATED);
    }

    async deleteAllInvalidTokens(): Promise<ResponseMessage> {
        //----> Delete all invalid tokens.
        await prisma.token.deleteMany({where: {expired: true, revoked: true}});

        //----> Send success response.
        return new ResponseMessage("All invalid tokens deleted successfully", "success", StatusCodes.OK);
    }

    async deleteInvalidTokensByUserId(userId: string): Promise<ResponseMessage> {
        //----> Delete all invalid tokens.
        await prisma.token.deleteMany({where: {expired: true, revoked: true, userId}});

        //----> Send success response.
        return new ResponseMessage("All invalid tokens deleted successfully", "success", StatusCodes.OK);
    }

    async revokeValidTokensByUserId(userId: string): Promise<ResponseMessage> {
        //----> Revoke all valid tokens.
        await prisma.token.updateMany({where: {userId}, data: {expired: true, revoked: true}});

        //----> Send success response.
        return new ResponseMessage("All valid tokens revoked successfully", "success", StatusCodes.OK);
    }
}

export const tokenService = new TokenService();