import {Request, Response} from "express";
import {tokenService} from "../services/token.service";
import {StatusCodes} from "http-status-codes";

export class TokenController {
    static async deleteAllInvalidTokens(req: Request, res: Response) {
        //----> Delete all invalid tokens.
        await tokenService.deleteAllInvalidTokens();

        //----> Respond with a success message.
        res.status(StatusCodes.OK).json({message: "All invalid tokens have been deleted."});
    }

    static async deleteInvalidTokensByUserId(req: Request, res: Response) {
        //----> Retrieve the userId from the request parameters.
        const userId = req.params.userId;

        //----> Delete all invalid tokens for the specified userId.
        await tokenService.deleteInvalidTokensByUserId(userId);

        //----> Respond with a success message.
        res.status(StatusCodes.OK).json({message: `All invalid tokens for userId: ${userId} have been deleted.`});
    }
}