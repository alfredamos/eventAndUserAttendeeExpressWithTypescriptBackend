import { Request, Response, NextFunction } from "express";
import {editProfileUserSchema, EditUserProfile} from "../validations/auth.validation";
import {validateWithZodSchema} from "../validations/zodSchema.validation";
import {StatusCodes} from "http-status-codes";
import catchError from "http-errors";

export function editUserValidationMiddleware(req: Request, _res: Response, next: NextFunction) {
    //----> Retrieve the editUser payload from the request body.
    const editUserProfile = req.body as EditUserProfile;

    //----> Validate the editUser payload.
    if (!validateWithZodSchema(editProfileUserSchema, editUserProfile)){
        throw catchError(StatusCodes.BAD_REQUEST, 'Invalid changeUserPassword payload.');
    }

    //----> Proceed to the next middleware.
    return next();
}