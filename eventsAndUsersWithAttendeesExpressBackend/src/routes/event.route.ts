import { Router } from "express";
import {eventController as EventController} from "../controllers/event.controller";
import {adminAuthorizationMiddleware} from "../middlewares/adminAuthorization.middleware";

const router = Router();

//----> Create an event and get all events end-points.
router.route("/")
    .get(EventController.getAllEvents)
    .post(adminAuthorizationMiddleware, EventController.createEvent);

//----> Delete, get, edit an event by id end-points.
router.route("/:id")
    .delete(adminAuthorizationMiddleware, EventController.deleteEventById)
    .get(EventController.getEventById)
    .patch(adminAuthorizationMiddleware, EventController.editEventById)



export default router;