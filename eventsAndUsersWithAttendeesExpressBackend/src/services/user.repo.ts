import {UserDto} from "../dto/user.dto";

export interface IUserService {
    deleteUserById(id: string): Promise<void>;
    getUserById(id: string): Promise<UserDto>;
    getAllUsers(): Promise<UserDto[]>;
}