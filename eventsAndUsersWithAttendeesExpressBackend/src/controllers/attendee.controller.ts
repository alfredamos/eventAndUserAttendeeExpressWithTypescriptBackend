import {Request, Response} from "express";
import {AttendeeRequest} from "../dto/attendeeRequest.dto";
import {attendeeService} from "../services/attendee.service";
import {StatusCodes} from "http-status-codes";
import {Status} from "../generated/prisma/enums";

export class AttendeeController {
    static async createAttendee(req: Request, res: Response) {
        //----> Get the eventId from the request body.
        const attendeeRequest = req.body as AttendeeRequest;

        //----> Create a new attendee record in the database
        await attendeeService.createAttendee(attendeeRequest);

        //----> Respond with a success message.
        res.status(StatusCodes.CREATED).json({message: "Attendee created successfully."});

    }

    static async deleteAttendeeById(req: Request, res: Response) {
        //----> Get the attendeeId from the request parameters.
        const eventId = req.params.eventId;
        const userId = req.params.userId;

        //----> Delete the attendee with the giving eventId and userId.
        await attendeeService.deleteAttendee(eventId, userId);

        //----> Respond with a success message.
        res.status(StatusCodes.OK).json({message: "Attendee deleted successfully."});

    }

    static async editAttendeeById(req: Request, res: Response) {
        //----> Get the attendeeId from the request parameters.
        const eventId = req.params.eventId;
        const userId = req.params.userId;

        //----> Get the updated attendee data from the request body.
        const attendeeRequest = req.body as AttendeeRequest;

        //----> Update the attendee with the giving eventId and userId.
        await attendeeService.editAttendee(eventId, userId, attendeeRequest);

        //----> Respond with a success message.
        res.status(StatusCodes.OK).json({message: "Attendee updated successfully."});
    }

    static async getAttendeeById(req: Request, res: Response) {
        //----> Get the attendeeId from the request parameters.
        const eventId = req.params.eventId;
        const userId = req.params.userId;

        //----> Get the attendee with the giving eventId and userId.
        const attendee = await attendeeService.getAttendeeById(eventId, userId);

        //----> Respond with the attendee.
        res.status(StatusCodes.OK).json(attendee);
    }

    static async getAllAttendees(req: Request, res: Response) {
        //----> Get all attendees from the database.
        const attendees = await attendeeService.getAllAttendees();

        //----> Respond with the attendees.
        res.status(StatusCodes.OK).json(attendees);
    }

    static async getAttendeesByEventIdAndUserId(req: Request, res: Response) {
        //----> Get the eventId from the request parameters.
        const eventId = req.params.eventId;
        const userId = req.params.userId;

        //----> Get the attendee with the giving eventId and userId.
        const attendee = await attendeeService.getAttendeesByEventIdAndUserId(eventId, userId);

        //----> Respond with the attendee.
        res.status(StatusCodes.OK).json(attendee);
    }

    static async getAttendeesByEventId(req: Request, res: Response) {
        //----> Get the eventId from the request parameters.
        const eventId = req.params.eventId;

        //----> Get the attendees with the giving eventId.
        const attendees = await attendeeService.getAttendeesByEventId(eventId);

        //----> Respond with the attendees.
        res.status(StatusCodes.OK).json(attendees);
    }

    static async getAttendeesByStatus(req: Request, res: Response) {
        //----> Get the status from the request parameters.
        const status = req.params.status;
        const attendeeStatus = status as Status;

        //----> Get the attendees with the giving status.
        const attendees = await attendeeService.getAttendeesByStatus(attendeeStatus);

        //----> Respond with the attendees.
        res.status(StatusCodes.OK).json(attendees);
    }

    static async getAttendeesByUserId() {}
}