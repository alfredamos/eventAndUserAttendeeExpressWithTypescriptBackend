import { NextFunction, Request, Response } from "express";
import {UuidTool} from "uuid-tool";
import catchError from 'http-errors';
import { StatusCodes } from "http-status-codes";


export function userIdValidationMiddleware(req: Request, _res: Response, next: NextFunction){
    const userId = req.params?.userId as string;

    console.log("In user-id-validator, userId : ", userId);

    const isValidId = UuidTool.isUuid(userId);

    if (!isValidId){
        throw catchError(StatusCodes.BAD_REQUEST, "Invalid id, please provide a valid id!");
    }

    next();
}