import { NextFunction, Request, Response } from "express";
import {UuidTool} from "uuid-tool";
import catchError from 'http-errors';
import { StatusCodes } from "http-status-codes";


export function ticketIdValidationMiddleware(req: Request, _res: Response, next: NextFunction){
    const ticketId = req.params?.ticketId as string;

    const isValidId = UuidTool.isUuid(ticketId);

    if (!isValidId){
        throw catchError(StatusCodes.BAD_REQUEST, "Invalid id, please provide a valid id!");
    }

    next();
}