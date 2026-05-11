import { Router } from "express";
import {idMiddleware} from "../middlewares/idCheckMiddleware";
import {ticketController} from "../controllers/ticket.controller";

const router = Router();

router.param("id", idMiddleware);

router.route("/")
    .get(ticketController.getAllTickets)
    .post(ticketController.createTicket);

router.route("/:id")
    .delete(ticketController.deleteTicketById)
    .get(ticketController.getTicketById)
    .patch(ticketController.editTicketById);

router.route("/by-customer-id/:customerId")
    .get(ticketController.getTicketsByCustomerId)


export default router;