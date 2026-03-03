import {StatusCodes} from "http-status-codes";

export class InternalServerErrorException extends Error {
    constructor(public statusCode: StatusCodes, public message: string) {
        super(message);
        this.name = "InternalServerErrorException";
        this.stack = new Error().stack;
        this.statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
    }
}