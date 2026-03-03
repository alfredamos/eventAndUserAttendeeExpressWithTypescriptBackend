import { Router } from "express";
import {eventController as EventController} from "../controllers/event.controller";

const router = Router();

//----> Create an event and get all events end-points.
router.route("/")
    .get(EventController.getAllEvents)
    .post(EventController.createEvent);

//----> Delete, get, edit an event by id end-points.
router.route("/:id")
    .delete(EventController.deleteEventById)
    .get(EventController.getEventById)
    .patch(EventController.editEventById)



export default router;