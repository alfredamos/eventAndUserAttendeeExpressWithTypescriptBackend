import { Request, Response } from "express";
import { tokenService } from "../services/token.service";
import { StatusCodes } from "http-status-codes";
import { ITokenService } from "../services/token.repo";

class TokenController {
  constructor(public iTokenService: ITokenService) {}

  deleteAllInvalidTokens = async (_req: Request, res: Response) => {
    //----> Delete all invalid tokens.
    await this.iTokenService.deleteAllInvalidTokens();

    //----> Respond with a success message.
    res
      .status(StatusCodes.OK)
      .json({ message: "All invalid tokens have been deleted." });
  };

  deleteInvalidTokensByUserId = async (req: Request, res: Response) => {
    //----> Retrieve the userId from the request parameters.
    const userId = req.params.userId as string;

    //----> Delete all invalid tokens for the specified userId.
    await this.iTokenService.deleteInvalidTokensByUserId(userId);

    //----> Respond with a success message.
    res
      .status(StatusCodes.OK)
      .json({
        message: `All invalid tokens for userId: ${userId} have been deleted.`,
      });
  };
}

export const tokenController = new TokenController(tokenService);
