import {StatusCodes} from "http-status-codes";

export class UnAuthorizeException extends Error {
    constructor(public statusCode: StatusCodes, public message: string) {
        super(message);
        this.name = "UnAuthorizeException";
        this.stack = new Error().stack;
        this.statusCode = StatusCodes.UNAUTHORIZED;
    }
}