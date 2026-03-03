import { NextFunction, Request, Response } from "express";
import {StatusCodes} from "http-status-codes";
import {authService} from "../services/auth.service";
import {isPublicRoute} from "../utils/publicRoutes.util";
import catchError from "http-errors";

export function authenticationMiddleware(req: Request, _res: Response, next: NextFunction) {
    //----> public routes send the payload to the next middleware.
    if(isPublicRoute(req)) return next();

    //----> private routes send an error if the user is not authenticated.
    const session = authService.getSession(req);

    if(!session) return catchError(StatusCodes.UNAUTHORIZED, "You are not authenticated!");

    //----> Go on to the next middleware.
    next();

}