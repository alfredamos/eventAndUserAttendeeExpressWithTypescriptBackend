import { Status } from "../generated/prisma/enums";
import {IAttendeeService} from "../repo/attendee.repo";
import {prisma} from "../db/prisma";
import {StatusCodes} from "http-status-codes";
import {AttendeeRequest, AttendeeResponse, toAttendeeResponse, toAttendeeResponses} from "../dto/attendeeRequest.dto";
import catchError from "http-errors";

class AttendeeService implements IAttendeeService {
    async createAttendee(request: AttendeeRequest): Promise<AttendeeResponse> {
        //----> Insert new-attendee into the attendee table.
        const attendee = await prisma.attendee.create({ data: {
                user: { connect: { id: request.userId } },
                event: { connect: { id: request.eventId } },
            }, include: { user: true, event: true }});

        //----> Send back response.
        return toAttendeeResponse(attendee);
    }

    async deleteAttendeeById(eventId: string, userId: string): Promise<void> {
        //----> Check if attendee exists.
        await this.getOneAttendee(eventId, userId);

        //----> Delete the attendee with the giving eventId and userId.
        await prisma.attendee.delete({where: {eventId_userId: {eventId, userId}}});
    }

    async editAttendeeById(eventId: string, userId: string, attendeeRequest: AttendeeRequest): Promise<void> {
        //----> Check if attendee exists.
        await this.getOneAttendee(eventId, userId);

        //----> Update the attendee with the giving eventId and userId.
        await prisma.attendee.update({
            where: { eventId_userId: {eventId, userId}},
            data: {
                status: attendeeRequest.status, // Update fields on the join table
            },
        });
    }

    async getAllAttendees(): Promise<AttendeeResponse[]> {
        //----> Get all attendees from db.
        const attendees = await prisma.attendee.findMany({include:{ user: true, event: true}});

        //----> Send back response.
        return toAttendeeResponses(attendees)
    }

    async getAttendeeById(eventId: string, userId: string): Promise<AttendeeResponse> {
        //----> Check if attendee exists.
        const attendee = await this.getOneAttendee(eventId, userId);

        //----> Send back response.
        return toAttendeeResponse(attendee)
    }

    async getAttendeesByEventId(eventId: string): Promise<AttendeeResponse[]> {
        //----> Get all attendees from db.
        const attendees = await prisma.attendee.findMany({where: {eventId}, include:{ user: true, event: true}});

        //----> Send back response.
        return toAttendeeResponses(attendees)
    }

    async getAttendeesByEventIdAndUserId(eventId: string, userId: string): Promise<AttendeeResponse[]> {
        //----> Get all attendees from db.
        const attendees = await prisma.attendee.findMany({where: {eventId, userId}, include:{ user: true, event: true}});

        //----> Send back response.
        return toAttendeeResponses(attendees)
    }

    async getAttendeesByUserId(userId: string): Promise<AttendeeResponse[]> {
        //----> Get all attendees from db.
        const attendees = await prisma.attendee.findMany({where: {userId}, include:{ user: true, event: true}});

        //----> Send back response.
        return toAttendeeResponses(attendees)
    }

    async getAttendeesByStatus(status: Status): Promise<AttendeeResponse[]> {
        //----> Get all attendees from db.
        const attendees = await prisma.attendee.findMany({where: {status}, include:{ user: true, event: true}});

        //----> Send back response.
        return toAttendeeResponses(attendees)
    }

    private async getOneAttendee(eventId: string, userId: string){
        //----> Get one attendee from db.
        const attendee = await prisma.attendee.findFirst({where: {eventId, userId}, include:{ user: true, event: true}});

        //----> Check for null attendee.
        if (!attendee){
            throw catchError(StatusCodes.NOT_FOUND, "Attendee not found.");
        }

        //----> Return the attendee.
        return attendee;
    }

}

export const attendeeService = new AttendeeService();