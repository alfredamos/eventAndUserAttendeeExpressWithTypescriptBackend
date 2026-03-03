import { Request, Response, NextFunction } from "express";
import {authService} from "../services/auth.service";
import {StatusCodes} from "http-status-codes";
import catchError from "http-errors";

export function adminAuthorizationMiddleware(req: Request, res: Response, next: NextFunction) {
    //----> Get a user session from the request.
    const session = authService.getSession(req);

    //----> Check if the user is an admin.
    if(!session.isAdmin) throw catchError(StatusCodes.FORBIDDEN, "You are not authorized to perform this action!")

    //----> Proceed to the next middleware.
    return next();
}