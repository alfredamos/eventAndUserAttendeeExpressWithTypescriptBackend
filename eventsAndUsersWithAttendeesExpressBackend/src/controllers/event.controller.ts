import {Request, Response} from "express";
import {Event} from "../generated/prisma/client";
import {EventCreateInput} from "../generated/prisma/models/Event";
import {eventService} from "../services/event.service";
import {StatusCodes} from "http-status-codes";
import {IEventService} from "../repo/event.repo";

class EventController {
    constructor(public iEventService: IEventService) {}

    createEvent = async (req: Request, res: Response) =>{
        //----> Get the event data from the request body.
        const eventData = req.body as EventCreateInput;

        //----> Create a new event.
        const response = await this.iEventService.createEvent(eventData);

        //----> Respond with the created event.
        res.status(StatusCodes.CREATED).json(response);
    }

    deleteEventById= async (req: Request, res: Response)=>{
        //----> Get the event id from the request parameters.
        const eventId = req.params.id as string;

        //----> Delete the event from the database.
        const response = await this.iEventService.deleteEventById(eventId);

        //----> Respond with the deletion status.
        res.status(StatusCodes.OK).json(response);
    }

    editEventById = async (req: Request, res: Response) => {
        //----> Get the event id from the request parameters.
        const eventId = req.params.id as string;

        //----> Get the updated event data from the request body.
        const eventData = req.body as Event;

        //----> Update the event in the database.
        const response = await this.iEventService.editEventById(eventId, eventData);

        //----> Respond with the updated event.
        res.status(StatusCodes.OK).json(response);
    }

    getAllEvents = async (_req: Request, res: Response) => {
        //----> Get all events from the database.
        const events = await this.iEventService.getAllEvents();

        //----> Respond with the events.
        res.status(StatusCodes.OK).json(events);
    }

    getEventById = async (req: Request, res: Response) => {
        //----> Get the event id from param.
        const eventId = req.params.id as string;

        //----> Get the event from the database.
        const event = await this.iEventService.getEventById(eventId);

        //----> Respond with the event.
        res.status(StatusCodes.OK).json(event);
    }
}

export const eventController = new EventController(eventService);