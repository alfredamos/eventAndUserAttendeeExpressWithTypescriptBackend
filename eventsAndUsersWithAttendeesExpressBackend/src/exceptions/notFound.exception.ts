import {StatusCodes} from "http-status-codes";

export class NotFoundException extends Error {
    constructor(public statusCode: StatusCodes, public message: string) {
        super(message);
        this.name = "NotFoundException";
        this.stack = new Error().stack;
        this.statusCode = StatusCodes.NOT_FOUND;
    }
}