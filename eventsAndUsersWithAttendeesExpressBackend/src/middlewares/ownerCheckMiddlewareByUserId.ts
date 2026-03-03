import { Request, Response, NextFunction } from "express";
import {authService} from "../services/auth.service";
import {StatusCodes} from "http-status-codes";
import catchError from "http-errors";

export function ownerCheckMiddlewareByUserId(req: Request, res: Response, next: NextFunction) {
    //----> Get the user session from the request.
    const session = authService.getSession(req);

    //----> Get the user id from the request.
    const userId = req.params.userId;

    //----> Check if the user is the owner of the resource.
    if(session?.id !== userId && !session.isAdmin) throw catchError(StatusCodes.FORBIDDEN, "You are not authorized to perform this action!");

    //----> Proceed to the next middleware.
    return next();
}