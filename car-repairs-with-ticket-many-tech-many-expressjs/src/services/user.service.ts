import {IUserService} from "./IUser.service";
import {fromUserToUserDto, UserDto} from "../models/userDto.model";
import {prisma} from "../db/prisma.db";
import catchError from "http-errors";
import {StatusCodes} from "http-status-codes";

export class UserService implements IUserService{
    async deleteUserById(id: string): Promise<UserDto> {
        //----> Check if user exists.
        await this.getOneUser(id);

        //----> Delete user from database.
        const deletedUser = await prisma.user.delete({where: {id}});

        //----> Send back deleted user.
        return fromUserToUserDto(deletedUser);
    }

    async getAllUsers(): Promise<UserDto[]> {
        //----> Fetch all users from database.
        const users = await prisma.user.findMany({});

        //----> Send back users.
        return users.map(fromUserToUserDto);
    }

    async getUserByEmail(email: string): Promise<UserDto> {
        //----> Fetch user with the giving email from database.
        const user = await prisma.user.findUnique({where: {email}});

        //----> Check if user exists.
        if(!user) throw catchError(StatusCodes.NOT_FOUND, "User not found in db!");

        //----> Send back response.
        return fromUserToUserDto(user);
    }

    async getUserById(id: string): Promise<UserDto> {
        //----> Fetch user with the giving id from database.
        const user = await this.getOneUser(id);

        //----> Send back response.
        return fromUserToUserDto(user);
    }

    private async getOneUser(id: string) {
        //----> Fetch user with the giving id from database.
        const user = await prisma.user.findUnique({where: {id}});

        //----> Check if user exists.
        if(!user) throw catchError(StatusCodes.NOT_FOUND, "User not found in db!");

        //----> Return user.
        return user;
    }
}

export const userService = new UserService();