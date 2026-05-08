import { signupUserSchema } from "../validations/auth.validation";
import { validateWithZodSchema } from "../validations/zodSchema.validation";
import { StatusCodes } from "http-status-codes";
import catchError from "http-errors";
export function signupUserValidationMiddleware(req, _res, next) {
    //----> Retrieve the signupUser payload from the request body.
    const signupUser = req.body;
    //----> Validate the signupUser payload.
    if (!validateWithZodSchema(signupUserSchema, signupUser)) {
        throw catchError(StatusCodes.BAD_REQUEST, 'Invalid changeUserPassword payload.');
    }
    //----> Proceed to the next middleware.
    return next();
}
//# sourceMappingURL=signupUserValidationMiddleware.js.map