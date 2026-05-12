import { Request, Response, NextFunction } from "express";
import {authService} from "../services/auth.service";
import catchError from "http-errors";
import {StatusCodes} from "http-status-codes";
import {isSameUser} from "./ownerCheckByTechIdMiddleware";

export function ownerCheckByIdMiddleware(request: Request, _response: Response, next: NextFunction) {
    //----> Get the id from the request params.
    const id = request.params?.id as string;

    //----> Get the user id from the session.
    const session = authService.getUserSession(request);
    const userId = session?.id;

    //----> Check if the user is the owner of the resource or admin.
    if (!isSameUser(id, userId) && !session?.isAdmin) throw catchError(StatusCodes.FORBIDDEN, "You are not authorized to access this resource!");

    //----> You are authorized to access this resource.
    next();
}