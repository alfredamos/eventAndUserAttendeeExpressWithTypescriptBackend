import { StatusCodes } from "http-status-codes";
function globalErrorHandlerMiddleware(error, _req, res, _next) {
    const statusCode = error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
    const message = error.message || "Something went wrong.";
    const status = error.statusCode || "fail";
    const name = error.name || "Internal Server Error.";
    return res.status(statusCode).json({
        status,
        message,
        name,
    });
}
export default globalErrorHandlerMiddleware;
//# sourceMappingURL=globalErrorHandler.middleware.js.map