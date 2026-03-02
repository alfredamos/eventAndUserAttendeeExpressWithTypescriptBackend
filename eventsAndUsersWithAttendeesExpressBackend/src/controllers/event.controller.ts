import {Request, Response} from "express";
import {Event} from "../generated/prisma/client";
import {EventCreateInput} from "../generated/prisma/models/Event";
import {eventService} from "../services/event.service";
import {StatusCodes} from "http-status-codes";

export class EventController {
    static async createEvent(req: Request, res: Response) {
        //----> Get the event data from the request body.
        const eventData = req.body as EventCreateInput;

        //----> Create a new event.
        const response = await eventService.createEvent(eventData);

        //----> Respond with the created event.
        res.status(StatusCodes.CREATED).json(response);
    }

    static async deleteEventById(req: Request, res: Response) {
        //----> Get the event id from the request parameters.
        const eventId = req.params.id;

        //----> Delete the event from the database.
        const response = await eventService.deleteEventById(eventId);

        //----> Respond with the deletion status.
        res.status(StatusCodes.OK).json(response);
    }

    static async editEventById(req: Request, res: Response) {
        //----> Get the event id from the request parameters.
        const eventId = req.params.id;

        //----> Get the updated event data from the request body.
        const eventData = req.body as Event;

        //----> Update the event in the database.
        const response = await eventService.editEventById(eventId, eventData);

        //----> Respond with the updated event.
        res.status(StatusCodes.OK).json(response);
    }

    static async getAllEvents(req: Request, res: Response) {
        //----> Get all events from the database.
        const events = await eventService.getAllEvents();

        //----> Respond with the events.
        res.status(StatusCodes.OK).json(events);
    }

    static async getEventById(req: Request, res: Response) {
        //----> Get the event id from param.
        const eventId = req.params.id;

        //----> Get the event from the database.
        const event = await eventService.getEventById(eventId);

        //----> Respond with the event.
        res.status(StatusCodes.OK).json(event);
    }
}