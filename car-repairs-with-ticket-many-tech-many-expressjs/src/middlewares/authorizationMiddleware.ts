import { Request, Response, NextFunction } from "express";
import {authService} from "../services/auth.service";
import catchError from "http-errors";
import {StatusCodes} from "http-status-codes";


export function authorizationMiddleware(request: Request, _response: Response, next: NextFunction) {
    //----> Log the incoming request.
    const route = request.originalUrl;
    console.log(`Incoming request in admin authorizer - method : ${request.method} , route : ${route}`);

    //----> Get user session.
    const session = authService.getUserSession(request);

    //----> Check for unauthenticated routes.
    if (!session?.isLoggedIn) throw catchError(StatusCodes.UNAUTHORIZED, "You are not logged in!");

    //----> Check for unauthorized routes.
    if (!session?.isAdmin) throw catchError(StatusCodes.FORBIDDEN, "You are not authorized to access this route!");

    //----> Authorization logic.
    next();
}