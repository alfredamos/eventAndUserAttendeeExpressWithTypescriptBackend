import { Router } from "express";
import {attendeeController as AttendeeController} from "../controllers/attendee.controller";

const router = Router();

//----> Create an attendee and get all attendees end-points.
router.route("/")
    .post(AttendeeController.createAttendee)
    .get(AttendeeController.getAllAttendees);

//----> Delete, get and patch an attendee end-points.
router.route("/:eventId/:userId")
    .delete(AttendeeController.deleteAttendeeById)
    .get(AttendeeController.getAttendeeById)
    .patch(AttendeeController.editAttendeeById)

//----> Get attendees by event-id and user-id end-point.
router.route("/:eventId/event-by-id-and-user-by-id/:userId")
    .get(AttendeeController.getAttendeesByEventIdAndUserId);

//----> Get attendees by event-id end-point.
router.route("/by-event-id/:eventId")
    .get(AttendeeController.getAttendeesByEventId);

//----> Get attendees by user-id end-point.
router.route("/by-user-id/:eventId")
    .get(AttendeeController.getAttendeesByUserId);

//----> Get attendees by status end-point.
router.route("/by-status/:status")
    .get(AttendeeController.getAttendeesByStatus);

export default router