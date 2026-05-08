import { Router } from "express";
import { TokenController } from "../controllers/token.controller";
const router = Router();
//----> Delete all invalidate tokens end-point.
router.route("/all/delete-all")
    .delete(TokenController.deleteAllInvalidTokens);
//----> Delete all invalid tokens by user-id.
router.route("/delete-by-user-id/:userId")
    .delete(TokenController.deleteInvalidTokensByUserId);
export default router;
//# sourceMappingURL=token.route.js.map