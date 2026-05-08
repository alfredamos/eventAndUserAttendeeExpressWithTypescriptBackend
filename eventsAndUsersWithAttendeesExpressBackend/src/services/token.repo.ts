import {Token} from "../generated/prisma/client";

export interface ITokenService {
    createToken(token: Token): Promise<void>;
    deleteAllInvalidTokens(): Promise<void>;
    deleteInvalidTokensByUserId(userId: string): Promise<void>;
    revokeValidTokensByUserId(userId: string): Promise<void>;
}