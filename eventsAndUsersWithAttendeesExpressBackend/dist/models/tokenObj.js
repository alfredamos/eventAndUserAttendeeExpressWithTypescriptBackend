import { TokenType } from "../generated/prisma/enums";
export class TokenObj {
    id = "";
    accessToken = "";
    expired = false;
    revoked = false;
    refreshToken = "";
    tokenType = TokenType.Bearer;
    userId = "";
}
//# sourceMappingURL=tokenObj.js.map