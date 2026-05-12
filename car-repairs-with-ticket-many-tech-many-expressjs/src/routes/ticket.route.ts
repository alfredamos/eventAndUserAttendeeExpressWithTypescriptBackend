import { Router } from "express";
import {idValidationMiddleware} from "../middlewares/idValidationCheckMiddleware";
import {ticketController} from "../controllers/ticket.controller";
import {customerIdValidationMiddleware} from "../middlewares/customerIdValidationCheckMiddleware";
import {authorizationMiddleware} from "../middlewares/authorizationMiddleware";

const router = Router();

router.param("id", idValidationMiddleware);
router.param("customerId", customerIdValidationMiddleware);

router.route("/")
    .get(authorizationMiddleware, ticketController.getAllTickets)
    .post(ticketController.createTicket);

router.route("/:id")
    .delete(authorizationMiddleware, ticketController.deleteTicketById)
    .get(ticketController.getTicketById)
    .patch(authorizationMiddleware, ticketController.editTicketById);

router.route("/by-customer-id/:customerId")
    .get(ticketController.getTicketsByCustomerId)


export default router;