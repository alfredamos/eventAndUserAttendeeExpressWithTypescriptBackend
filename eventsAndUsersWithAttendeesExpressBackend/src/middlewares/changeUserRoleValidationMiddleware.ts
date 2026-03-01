import { Request, Response, NextFunction } from "express";
import {ChangeUserRole, changeUserRoleSchema} from "../validations/auth.validation";
import {validateWithZodSchema} from "../validations/zodSchema.validation";
import {StatusCodes} from "http-status-codes";
import catchError from "http-errors";

export function changeUserRoleValidationMiddleware(req: Request, _res: Response, next: NextFunction) {
    //----> Retrieve the changeUserRole payload from the request body.
    const changeUserRole = req.body as ChangeUserRole;

    //----> Validate the changeUserRole payload.
    if (!validateWithZodSchema(changeUserRoleSchema, changeUserRole)){
        throw catchError(StatusCodes.BAD_REQUEST, 'Invalid changeUserPassword payload.');
    }

    //----> Proceed to the next middleware.
    return next();
}