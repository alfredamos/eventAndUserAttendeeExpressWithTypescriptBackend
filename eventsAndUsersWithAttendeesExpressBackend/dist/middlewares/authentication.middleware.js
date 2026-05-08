import catchError from "http-errors";
import { StatusCodes } from "http-status-codes";
import { authService } from "../services/auth.service";
import { isPublicRoute } from "../utils/publicRoutes.util";
export function authenticationMiddleware(req, _res, next) {
    //----> public routes send the payload to the next middleware.
    if (isPublicRoute(req))
        return next();
    //----> private routes send an error if the user is not authenticated.
    const session = authService.getSession(req);
    if (!session)
        throw catchError(StatusCodes.UNAUTHORIZED, "You are not authenticated!");
    //----> Go on to the next middleware.
    next();
}
//# sourceMappingURL=authentication.middleware.js.map