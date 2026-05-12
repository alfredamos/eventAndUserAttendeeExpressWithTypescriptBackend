import { NextFunction, Request, Response } from "express";
import {UuidTool} from "uuid-tool";
import catchError from 'http-errors';
import { StatusCodes } from "http-status-codes";


export function customerIdValidationMiddleware(req: Request, _res: Response, next: NextFunction){
    const customerId = req.params?.customerId as string;

    console.log("In customer-id-validator, customerId : ", customerId);

    const isValidId = UuidTool.isUuid(customerId);

    if (!isValidId){
        throw catchError(StatusCodes.BAD_REQUEST, "Invalid id, please provide a valid id!");
    }

    next();
}