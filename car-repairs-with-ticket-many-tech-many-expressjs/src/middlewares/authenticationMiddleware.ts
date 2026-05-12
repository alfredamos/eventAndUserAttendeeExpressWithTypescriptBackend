import { Request, Response, NextFunction } from "express";
import {isPublicRoute} from "../utils/publicRoute";
import {authService} from "../services/auth.service";
import {StatusCodes} from "http-status-codes";
import catchError from "http-errors";

function authenticationMiddleware(request: Request, _response: Response, next: NextFunction) {
    //----> Log the incoming request.
    const route = request.originalUrl;
    console.log(`Incoming request in authenticator - method : ${request.method} , route : ${route}`);

    //----> Check for public routes.
    const hasPublicRoute = isPublicRoute(request);
    if (hasPublicRoute) return next(); //----> Skip authentication for public routes.

    //----> Get user session.
    const session = authService.getUserSession(request);

    //----> Check for unauthenticated routes.
    if (!session.isLoggedIn) throw catchError(StatusCodes.UNAUTHORIZED, "You are not authorized to access this route!");

    //----> Authenticated routes.
    next();
}

export default authenticationMiddleware;