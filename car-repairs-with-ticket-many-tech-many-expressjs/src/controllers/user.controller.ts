import {userService as userServiceProvider} from "../services/user.service";
import {Request, Response} from "express";
import {StatusCodes} from "http-status-codes";
import {IUserService} from "../services/IUser.service";

class UserController {
    constructor(private userService: IUserService) {}

    deleteUserById = async (request: Request, response: Response) => {
        //----> Get the user id from params.
        const id = request?.params?.id as string;

        //----> Call the service method to delete the user.
        const user = await this.userService.deleteUserById(id);

        //----> Return the user.
        return response.status(StatusCodes.OK).json(user);
    }

    getUserById= async (request: Request, response: Response) => {
        //----> Get the user id from params.
        const id = request?.params?.id as string;

        //----> Call the service method to fetch the user.
        const user = await this.userService.getUserById(id);

        //----> Return the user.
        return response.status(StatusCodes.OK).json(user);
    }

    getUserByEmail = async (request: Request, response: Response) => {
        //----> Get the user email from params.
        const email = request?.params?.email as string;

        //----> Call the service method to fetch the user.
        const user = await this.userService.getUserByEmail(email);

        //----> Return the user.
        return response.status(StatusCodes.OK).json(user);
    }

    getAllUsers = async (_request: Request, response: Response)=> {
        console.log("getAllUsers");
        //----> Call the service method to fetch all users.
        const users = await this.userService.getAllUsers();

        //----> Return the users.
        return response.status(StatusCodes.OK).json(users);
    }
}

export const userController = new UserController(userServiceProvider);