import {EventDto, toEventDto} from "../dto/event.dto";
import { Event } from "../generated/prisma/client";
import { EventCreateInput } from "../generated/prisma/models";
import {IEventService} from "../repo/event.repo";
import {ResponseMessage} from "../utils/responseMessage.util";
import {prisma} from "../db/prisma";
import {StatusCodes} from "http-status-codes";
import catchError from "http-errors";

class EventService implements IEventService {
    async createEvent(event: EventCreateInput): Promise<EventDto> {
        //----> Create the event in the database.
        const newEvent = await prisma.event.create({data: event});

        //----> Return the created event.
        return toEventDto(newEvent);
    }

    async deleteEventById(id: string): Promise<ResponseMessage> {
        //----> Check if the event exists.
        await this.getOneEvent(id);

        //----> Delete the event from the database.
        await prisma.event.delete({where: {id}});

        //----> Return a success message.
        return new ResponseMessage("Event deleted successfully.", "success", StatusCodes.OK);
    }

    async editEventById(id: string, event: Event): Promise<ResponseMessage> {
        //----> Check if the event exists.
        await this.getOneEvent(id);

        //----> Update the event in the database.
        await prisma.event.update({where: {id}, data: event});

        //----> Return a success message.
        return new ResponseMessage("Event updated successfully.", "success", StatusCodes.OK);
    }

    async getEventById(id: string): Promise<EventDto> {
        //----> Fetch the event with the given id.
        const event = await this.getOneEvent(id);

        //----> Send back response.
        return toEventDto(event);
    }

    async getAllEvents(): Promise<EventDto[]> {
        //----> Fetch all events from the database.
        const events = await prisma.event.findMany();

        //----> Return the events.
        return events.map(toEventDto);
    }

    private async getOneEvent(id: string) {
        //----> Fetch the event from the database.
        const event = await prisma.event.findUnique({where: {id}});

        //----> Check for null event.
        if (!event){
            throw catchError(StatusCodes.NOT_FOUND, "Event not found.");
        }

        //----> Return the event.
        return event;
    }

}

export const eventService = new EventService();