import { loginUserSchema } from "../validations/auth.validation";
import { validateWithZodSchema } from "../validations/zodSchema.validation";
import { StatusCodes } from "http-status-codes";
import catchError from "http-errors";
export function loginUserValidationMiddleware(req, _res, next) {
    //----> Retrieve the loginUser payload from the request body.
    const loginUser = req.body;
    //----> Validate the loginUser payload.
    if (!validateWithZodSchema(loginUserSchema, loginUser)) {
        throw catchError(StatusCodes.BAD_REQUEST, 'Invalid changeUserPassword payload.');
    }
    //----> Proceed to the next middleware.
    return next();
}
//# sourceMappingURL=loginUserValidationMiddleware.js.map