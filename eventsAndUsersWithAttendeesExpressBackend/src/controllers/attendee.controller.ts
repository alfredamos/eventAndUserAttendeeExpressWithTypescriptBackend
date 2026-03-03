import {Request, Response} from "express";
import {AttendeeRequest} from "../dto/attendeeRequest.dto";
import {attendeeService} from "../services/attendee.service";
import {StatusCodes} from "http-status-codes";
import {Status} from "../generated/prisma/enums";
import {IAttendeeService} from "../repo/attendee.repo";
import {capitalizeFirstLetter} from "../utils/capitalizeFirstLetter.util";

class AttendeeController {
    constructor(public iAttendeeService: IAttendeeService) {}

    createAttendee = async (req: Request, res: Response) => {
        //----> Get the eventId from the request body.
        const attendeeRequest = req.body as AttendeeRequest;

        //----> Create a new attendee record in the database
        const attendee = await this.iAttendeeService.createAttendee(attendeeRequest);

        //----> Respond with a success message.
        res.status(StatusCodes.CREATED).json(attendee);

    }

    deleteAttendeeById = async (req: Request, res: Response) => {
        //----> Get the attendeeId from the request parameters.
        const eventId = req.params.eventId as string;
        const userId = req.params.userId as string;

        //----> Delete the attendee with the giving eventId and userId.
        await this.iAttendeeService.deleteAttendeeById(eventId, userId);

        //----> Respond with a success message.
        res.status(StatusCodes.OK).json({message: "Attendee deleted successfully."});

    }

    editAttendeeById = async (req: Request, res: Response) => {
        //----> Get the attendeeId from the request parameters.
        const eventId = req.params.eventId as string;
        const userId = req.params.userId as string;

        //----> Get the updated attendee data from the request body.
        const attendeeRequest = req.body as AttendeeRequest;

        //----> Update the attendee with the giving eventId and userId.
        await this.iAttendeeService.editAttendeeById(eventId, userId, attendeeRequest);

        //----> Respond with a success message.
        res.status(StatusCodes.OK).json({message: "Attendee updated successfully."});
    }

    getAttendeeById = async (req: Request, res: Response) => {
        //----> Get the attendeeId from the request parameters.
        const eventId = req.params.eventId as string;
        const userId = req.params.userId as string;

        //----> Get the attendee with the giving eventId and userId.
        const attendee = await this.iAttendeeService.getAttendeeById(eventId, userId);

        //----> Respond with the attendee.
        res.status(StatusCodes.OK).json(attendee);
    }

    getAllAttendees = async (_req: Request, res: Response) => {
        //----> Get all attendees from the database.
        const attendees = await this.iAttendeeService.getAllAttendees();

        //----> Respond with the attendees.
        res.status(StatusCodes.OK).json(attendees);
    }

    getAttendeesByEventIdAndUserId = async (req: Request, res: Response) => {
        //----> Get the eventId from the request parameters.
        const eventId = req.params.eventId as string;
        const userId = req.params.userId as string;

        //----> Get the attendee with the giving eventId and userId.
        const attendee = await this.iAttendeeService.getAttendeesByEventIdAndUserId(eventId, userId);

        //----> Respond with the attendee.
        res.status(StatusCodes.OK).json(attendee);
    }

    getAttendeesByEventId = async (req: Request, res: Response) => {
        //----> Get the eventId from the request parameters.
        const eventId = req.params.eventId as string;

        console.log("In get-attendees-by-event-id", eventId);

        //----> Get the attendees with the giving eventId.
        const attendees = await this.iAttendeeService.getAttendeesByEventId(eventId);

        //----> Respond with the attendees.
        res.status(StatusCodes.OK).json(attendees);
    }

    getAttendeesByStatus = async (req: Request, res: Response) => {
        //----> Get the status from the request parameters.
        const status = capitalizeFirstLetter(req.params.status as string);
        const attendeeStatus = status as Status;

        //----> Get the attendees with the giving status.
        const attendees = await this.iAttendeeService.getAttendeesByStatus(attendeeStatus);

        //----> Respond with the attendees.
        res.status(StatusCodes.OK).json(attendees);
    }

    getAttendeesByUserId = async (req: Request, res: Response) => {
        //----> Get the userId from the request parameters.
        const userId = req.params.userId as string;

        //----> Get the attendees with the giving userId.
        const attendees = await this.iAttendeeService.getAttendeesByUserId(userId);

        //----> Respond with the attendees.
        res.status(StatusCodes.OK).json(attendees);
    }
}

export const attendeeController = new AttendeeController(attendeeService);