import { Request, Response, NextFunction } from "express";
import {LoginUser, loginUserSchema} from "../validations/auth.validation";
import {validateWithZodSchema} from "../validations/zodSchema.validation";
import {StatusCodes} from "http-status-codes";
import catchError from "http-errors";

export function loginUserValidationMiddleware(req: Request, _res: Response, next: NextFunction) {
    //----> Retrieve the loginUser payload from the request body.
    const loginUser = req.body as LoginUser;

    //----> Validate the loginUser payload.
    if (!validateWithZodSchema(loginUserSchema, loginUser)){
        throw catchError(StatusCodes.BAD_REQUEST, 'Invalid changeUserPassword payload.');
    }

    //----> Proceed to the next middleware.
    return next();
}