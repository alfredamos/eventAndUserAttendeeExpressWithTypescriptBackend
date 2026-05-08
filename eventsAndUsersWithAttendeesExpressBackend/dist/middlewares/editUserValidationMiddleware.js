import { editProfileUserSchema } from "../validations/auth.validation";
import { validateWithZodSchema } from "../validations/zodSchema.validation";
import { StatusCodes } from "http-status-codes";
import catchError from "http-errors";
export function editUserValidationMiddleware(req, _res, next) {
    //----> Retrieve the editUser payload from the request body.
    const editUserProfile = req.body;
    //----> Validate the editUser payload.
    if (!validateWithZodSchema(editProfileUserSchema, editUserProfile)) {
        throw catchError(StatusCodes.BAD_REQUEST, 'Invalid changeUserPassword payload.');
    }
    //----> Proceed to the next middleware.
    return next();
}
//# sourceMappingURL=editUserValidationMiddleware.js.map