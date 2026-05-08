import { Role } from "../generated/prisma/enums";
export class Session {
    id = "";
    name = "";
    email = "";
    role = Role.User;
    accessToken = "";
    isLoggedIn = false;
    isAdmin = false;
}
//# sourceMappingURL=session.model.js.map