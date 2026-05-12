import { Request, Response, NextFunction } from "express";
import {authService} from "../services/auth.service";
import catchError from "http-errors";
import {StatusCodes} from "http-status-codes";
import {technicianService} from "../services/technician.service";

export async function ownerCheckByTechIdMiddleware(request: Request, _response: Response, next: NextFunction) {
    //----> Get the id from the request params.
    const techId = request.params?.techId as string;

    const userIdFromTechId = (await technicianService.getTechnicianById(techId))?.userId;

    //----> Get the user id from the session.
    const session = authService.getUserSession(request);
    const userId = session?.id;

    //----> Check if the user is the owner of the resource or admin.
    if (!isSameUser(userIdFromTechId, userId) && !session?.isAdmin) throw catchError(StatusCodes.FORBIDDEN, "You are not authorized to access this resource!");

    //----> You are authorized to access this resource.
    next();
}

export function isSameUser(userId1: string, userId2: string) { return userId1.normalize() === userId2.normalize(); }