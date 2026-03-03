import {IUserService} from "../repo/user.repo";
import {Request, Response} from "express";
import {userService} from "../services/user.service";
import {StatusCodes} from "http-status-codes";


class UserController {
    constructor(public iUserService: IUserService) {}

    deleteUserById = async (req: Request, res: Response) => {
        //----> Retrieve the userId from the request params.
        const id = req.params.id as string;

        //----> Delete the user from the database.
        await this.iUserService.deleteUserById(id);

        //----> Respond with a success message.
        res.status(StatusCodes.OK).json({message: "User deleted successfully"});
    }

    getAllUsers = async (_req: Request, res: Response) => {
        //----> Fetch all users from the database.
        const users = await this.iUserService.getAllUsers();

        //----> Respond with the users.
        res.status(StatusCodes.OK).json(users);
    }

    getUserById = async (req: Request, res: Response) => {
        //----> Retrieve the userId from the request params.
        const id = req.params.id as string;

        //----> Fetch the user from the database.
        const user = await this.iUserService.getUserById(id);

        //----> Respond with the user.
        res.status(StatusCodes.OK).json(user);
    }
}

export const userController = new UserController(userService);

