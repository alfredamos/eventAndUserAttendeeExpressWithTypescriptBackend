import { Router } from "express";
import {assignedTicketController} from "../controllers/assignedTicket.controller";
import {techIdValidationMiddleware} from "../middlewares/techIdValidationCheckMiddleware";
import {ticketIdValidationMiddleware} from "../middlewares/ticketIdValidationCheckMiddleware";
import authenticationMiddleware from "../middlewares/authenticationMiddleware";
import {authorizationMiddleware} from "../middlewares/authorizationMiddleware";
import {ownerCheckByTechIdMiddleware} from "../middlewares/ownerCheckByTechIdMiddleware";

const router = Router();

router.param("techId", techIdValidationMiddleware);
router.param("ticketId", ticketIdValidationMiddleware);

router.route("/")
    .get(authenticationMiddleware, assignedTicketController.getAllAssignedTickets)
    .post(authorizationMiddleware, assignedTicketController.createAssignedTicket);

router.route("/change-status/:techId/:ticketId")
    .patch(ownerCheckByTechIdMiddleware, assignedTicketController.changeAssignedTicketStatus);

router.route("/by-tech-id/:techId")
    .get(ownerCheckByTechIdMiddleware, assignedTicketController.getAssignedTicketByTechId);

router.route("/by-ticket-id/:ticketId")
    .get(assignedTicketController.getAssignedTicketByTicketId);

router.route("/all/completed")
    .get(authorizationMiddleware, assignedTicketController.getCompletedAssignedTickets);

router.route("/all/incompleted")
    .get(authorizationMiddleware, assignedTicketController.getIncompletedAssignedTickets);

router.route("/:techId/:ticketId")
    .delete(authorizationMiddleware, assignedTicketController.deleteAssignedTicketById)
    .get(ownerCheckByTechIdMiddleware, assignedTicketController.getAssignedTicketById)
    .patch(ownerCheckByTechIdMiddleware, assignedTicketController.editAssignedTicketById);

export default router;