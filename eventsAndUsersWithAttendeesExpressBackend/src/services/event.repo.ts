import {Event, Prisma} from "../generated/prisma/client";
import {EventDto} from "../dto/event.dto";
import {ResponseMessage} from "../utils/responseMessage.util";

export interface IEventService {
    createEvent(event: Prisma.EventCreateInput): Promise<EventDto>;
    deleteEventById(id: string): Promise<ResponseMessage>;
    editEventById(id: string, event: Event): Promise<ResponseMessage>;
    getEventById(id: string): Promise<EventDto>;
    getAllEvents(): Promise<EventDto[]>;
}