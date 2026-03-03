import { Request, Response, NextFunction } from "express";
import {authService} from "../services/auth.service";
import {Role} from "../generated/prisma/enums";
import {StatusCodes} from "http-status-codes";

export function adminAuthorizationMiddleware(req: Request, res: Response, next: NextFunction) {
    //----> Get a user session from the request.
    const session = authService.getSession(req);

    //----> Check if the user is an admin.
    if(session.isAdmin) return res.status(StatusCodes.FORBIDDEN).json({message: "You are not authorized to perform this action!"});

    //----> Proceed to the next middleware.
    return next();
}