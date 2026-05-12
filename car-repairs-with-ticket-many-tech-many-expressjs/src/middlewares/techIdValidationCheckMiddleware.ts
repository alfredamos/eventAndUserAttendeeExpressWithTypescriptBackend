import { NextFunction, Request, Response } from "express";
import {UuidTool} from "uuid-tool";
import catchError from 'http-errors';
import { StatusCodes } from "http-status-codes";


export function techIdValidationMiddleware(req: Request, _res: Response, next: NextFunction){
    const techId = req.params?.techId as string;

    console.log("In tech-id-validator, techId : ", techId);

    const isValidId = UuidTool.isUuid(techId);

    if (!isValidId){
        throw catchError(StatusCodes.BAD_REQUEST, "Invalid id, please provide a valid id!");
    }

    next();
}