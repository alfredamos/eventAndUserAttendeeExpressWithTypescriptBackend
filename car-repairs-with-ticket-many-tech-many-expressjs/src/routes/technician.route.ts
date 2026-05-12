import { Router } from "express";
import {technicianController} from "../controllers/technician.controller";
import {idValidationMiddleware} from "../middlewares/idValidationCheckMiddleware";
import {userIdValidationMiddleware} from "../middlewares/userIdValidationCheckMiddleware";
import {authorizationMiddleware} from "../middlewares/authorizationMiddleware";

export const router = Router();

router.param("id", idValidationMiddleware);
router.param("userId", userIdValidationMiddleware);

router.route("/")
    .get(authorizationMiddleware, technicianController.getAllTechnicians)
    .post(technicianController.createTechnician);

router.route("/:id")
    .delete(authorizationMiddleware, technicianController.deleteTechnicianById)
    .get(technicianController.getTechnicianById)
    .patch(technicianController.editTechnicianById);

router.route("/by-specialty/:specialty")
    .get(authorizationMiddleware, technicianController.getTechniciansBySpecialty);

router.route("/by-user-id/:userId")
    .get(technicianController.getTechniciansByUserId)

export default router;