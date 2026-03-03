import { HttpError } from "http-errors";
import {Request, Response, NextFunction} from "express";
import { StatusCodes } from "http-status-codes";

function globalErrorHandlerMiddleware(error: HttpError, _req: Request, res: Response, next: NextFunction){
    //----> Check for error.
    const isError = error instanceof HttpError;

    const statusCode = isError? error.statusCode : StatusCodes.INTERNAL_SERVER_ERROR;
    const message = isError ? error.message : "Something went wrong.";
    const status = isError? error.statusCode : "fail"
    const name = isError? error.name : "Internal Server Error.";

    return res.status(statusCode).json({
        status,
        message,
        name,
    });
}

export default  globalErrorHandlerMiddleware