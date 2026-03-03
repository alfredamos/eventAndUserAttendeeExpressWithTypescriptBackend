import {StatusCodes} from "http-status-codes";

export class BadRequestException extends Error {
    constructor(public statusCode: StatusCodes, public message: string) {
        super(message);
        this.name = "BadRequestException";
        this.stack = new Error().stack;
        this.statusCode = StatusCodes.BAD_REQUEST;
    }
}