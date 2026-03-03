import { Router } from "express";
import {attendeeController as AttendeeController} from "../controllers/attendee.controller";
import {ownerCheckMiddlewareByUserId} from "../middlewares/ownerCheckMiddlewareByUserId";
import {adminAuthorizationMiddleware} from "../middlewares/adminAuthorization.middleware";

const router = Router();

//----> Create an attendee and get all attendees end-points.
router.route("/")
    .post(AttendeeController.createAttendee)
    .get(adminAuthorizationMiddleware, AttendeeController.getAllAttendees);

//----> Get attendees by event-id end-point.
router.route("/by-event-id/:eventId")
    .get(adminAuthorizationMiddleware, AttendeeController.getAttendeesByEventId);

//----> Get attendees by user-id end-point.
router.route("/by-user-id/:userId")
    .get(ownerCheckMiddlewareByUserId, AttendeeController.getAttendeesByUserId);

//----> Get attendees by status end-point.
router.route("/by-status/:status")
    .get(adminAuthorizationMiddleware, AttendeeController.getAttendeesByStatus);

//----> Get attendees by event-id and user-id end-point.
router.route("/:eventId/event-by-id-and-user-by-id/:userId")
    .get(adminAuthorizationMiddleware, AttendeeController.getAttendeesByEventIdAndUserId);

//----> Delete, get and patch an attendee end-points.
router.route("/:eventId/:userId")
    .delete(ownerCheckMiddlewareByUserId, AttendeeController.deleteAttendeeById)
    .get(ownerCheckMiddlewareByUserId, AttendeeController.getAttendeeById)
    .patch(ownerCheckMiddlewareByUserId, AttendeeController.editAttendeeById)

export default router