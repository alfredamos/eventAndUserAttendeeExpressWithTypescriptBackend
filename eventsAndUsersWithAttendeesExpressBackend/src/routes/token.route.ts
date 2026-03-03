import { Router } from "express";
import {tokenController as TokenController} from "../controllers/token.controller";
import {adminAuthorizationMiddleware} from "../middlewares/adminAuthorization.middleware";
import {ownerCheckMiddlewareByUserId} from "../middlewares/ownerCheckMiddlewareByUserId";

const router = Router();

//----> Delete all invalidate tokens end-point.
router.route("/all/delete-all")
    .delete(adminAuthorizationMiddleware, TokenController.deleteAllInvalidTokens);

//----> Delete all invalid tokens by user-id.
router.route("/delete-by-user-id/:userId")
    .delete(ownerCheckMiddlewareByUserId, TokenController.deleteInvalidTokensByUserId);


export default router;