import { changeUserPasswordSchema } from "../validations/auth.validation";
import { validateWithZodSchema } from "../validations/zodSchema.validation";
import { StatusCodes } from "http-status-codes";
import catchError from "http-errors";
export function changeUserPasswordValidationMiddleware(req, _res, next) {
    //----> Retrieve the changeUserPassword payload from the request body.
    const changeUserPassword = req.body;
    //----> Validate the changeUserPassword payload.
    if (!validateWithZodSchema(changeUserPasswordSchema, changeUserPassword)) {
        throw catchError(StatusCodes.BAD_REQUEST, 'Invalid changeUserPassword payload.');
    }
    //----> Proceed to the next middleware.
    return next();
}
//# sourceMappingURL=changeUserPasswordValidationMiddleware.js.map