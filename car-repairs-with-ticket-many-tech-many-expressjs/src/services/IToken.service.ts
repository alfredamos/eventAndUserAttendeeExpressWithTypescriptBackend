import {ResponseMessage} from "../utils/responseMessage";
import {TokenUncheckedCreateInput} from "../generated/prisma/models/Token";

export interface ITokenService {
    createToken(token: TokenUncheckedCreateInput): Promise<ResponseMessage>;
    deleteAllInvalidTokens(): Promise<ResponseMessage>;
    deleteInvalidTokensByUserId(userId: string): Promise<ResponseMessage>;
    revokeValidTokensByUserId(userId: string): Promise<ResponseMessage>;
}