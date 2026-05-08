import { StatusCodes } from "http-status-codes";
import catchError from "http-errors";
export function validateWithZodSchema(schema, data) {
    const result = schema.safeParse(data);
    if (!result.success) {
        throw catchError(StatusCodes.BAD_REQUEST, `${result.error.message}`);
    }
    return result.data;
}
//# sourceMappingURL=zodSchema.validation.js.map