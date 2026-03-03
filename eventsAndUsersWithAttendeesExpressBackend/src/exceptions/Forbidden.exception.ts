import {StatusCodes} from "http-status-codes";

export class ForbiddenException extends Error {
    constructor(public statusCode: StatusCodes, public message: string) {
        super(message);
        this.name = "ForbiddenException";
        this.stack = new Error().stack;
        this.statusCode = StatusCodes.FORBIDDEN;
    }
}