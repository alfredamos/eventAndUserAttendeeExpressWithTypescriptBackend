import { authService } from "../services/auth.service";
import { StatusCodes } from "http-status-codes";
export class AuthController {
    static async changeUserPassword(req, res) {
        //----> Retrieve changeUserPassword payload from the request body.
        const changeUserPassword = req.body;
        //----> Change the user password.
        const response = await authService.changeUserPassword(changeUserPassword);
        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }
    static async changeUserRole(req, res) {
        //----> Retrieve changeUserRole payload from the request body.
        const changeUserRole = req.body;
        //----> Change the user role.
        const response = await authService.changeUserRole(changeUserRole, req);
        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }
    static async editUserProfile(req, res) {
        //----> Retrieve editUserProfile payload from the request body.
        const editUserProfile = req.body;
        //----> Edit the user profile.
        const response = await authService.editUserProfile(editUserProfile);
        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }
    static async getCurrentUser(req, res) {
        //----> Retrieve the current user.
        const currentUser = await authService.getCurrentUser(req);
        //----> Send the current user back to the client.
        res.status(StatusCodes.OK).json(currentUser);
    }
    static async loginUser(req, res) {
        //----> Retrieve loginUser payload from the request body.
        const loginUser = req.body;
        //----> Login the user.
        const response = await authService.loginUser(loginUser, res);
        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }
    static async logoutUser(req, res) {
        //----> Logout the user.
        const response = await authService.logoutUser(req, res);
        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }
    static async refreshUserToken(req, res) {
        //----> Refresh the user token.
        const response = await authService.refreshToken(req, res);
        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }
    static async signupUser(req, res) {
        //----> Retrieve signupUser payload from the request body.
        const signupUser = req.body;
        //----> Signup the new user.
        const response = await authService.signupUser(signupUser);
        //----> Send the response back to the client.
        res.status(StatusCodes.OK).json(response);
    }
}
//# sourceMappingURL=auth.controller.js.map