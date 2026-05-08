import { changeUserRoleSchema } from "../validations/auth.validation";
import { validateWithZodSchema } from "../validations/zodSchema.validation";
import { StatusCodes } from "http-status-codes";
import catchError from "http-errors";
export function changeUserRoleValidationMiddleware(req, _res, next) {
    //----> Retrieve the changeUserRole payload from the request body.
    const changeUserRole = req.body;
    //----> Validate the changeUserRole payload.
    if (!validateWithZodSchema(changeUserRoleSchema, changeUserRole)) {
        throw catchError(StatusCodes.BAD_REQUEST, 'Invalid changeUserPassword payload.');
    }
    //----> Proceed to the next middleware.
    return next();
}
//# sourceMappingURL=changeUserRoleValidationMiddleware.js.map