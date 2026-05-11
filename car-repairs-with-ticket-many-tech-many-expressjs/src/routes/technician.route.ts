import { Router } from "express";
import {technicianController} from "../controllers/technician.controller";

export const router = Router();


router.route("/")
    .get(technicianController.getAllTechnicians)
    .post(technicianController.createTechnician);

router.route("/:id")
    .delete(technicianController.deleteTechnicianById)
    .get(technicianController.getTechnicianById)
    .patch(technicianController.editTechnicianById);

router.route("/by-specialty/:specialty")
    .get(technicianController.getTechniciansBySpecialty);

router.route("/by-user-id/:userId")
    .get(technicianController.getTechniciansByUserId)

export default router;