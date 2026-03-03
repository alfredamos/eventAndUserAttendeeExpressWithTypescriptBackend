import {fromUserToUserDto, UserDto} from "../dto/user.dto";
import {IUserService} from "../repo/user.repo";
import {prisma} from "../db/prisma";
import catchError from "http-errors";
import {StatusCodes} from "http-status-codes";
import {User} from "../generated/prisma/client";

class UserService implements IUserService {
    async deleteUserById(id: string): Promise<void> {
        //----> Check if user exists.
        await this.getOneUser(id);

        //----> Delete user from database.
        await prisma.user.delete({where: {id}});
    }

    async getUserById(id: string): Promise<UserDto> {
        //----> Fetch user from a database.
        const user = await this.getOneUser(id);

        //----> Return user.
        return fromUserToUserDto(user)
    }

    async getAllUsers(): Promise<UserDto[]> {
        //----> Fetch all users from database.
        const users = await prisma.user.findMany();

        //----> Return users.
        return users.map(fromUserToUserDto);
    }

    private async getOneUser(id: string) {
        //----> Fetch user from a database
        const user = await prisma.user.findUnique({where: {id}});

        //----> Check for null user.
        if (!user){
            throw catchError(StatusCodes.NOT_FOUND, "User not found.");
        }

        //----> Return user.
        return user;
    }
}

export const userService = new UserService();