import {Status} from "../generated/prisma/enums";

export class AttendeeRequest {
    eventId?: string;
    userId?: string;
    status?: Status
}

import {Gender} from "../generated/prisma/enums";
import {Attendee} from "../generated/prisma/client";

export class AttendeeResponse {
    eventId: string;
    userId: string;
    status: Status;
    eventName: string;
    description: string;
    location: string;
    date: Date;
    userName: string;
    userEmail: string;
    userImage: string;
    userPhone: string;
    gender: Gender;
}

export function toAttendeeResponse(attendee: Attendee): AttendeeResponse {
    return{
        eventId: attendee.eventId,
        userId: attendee.userId,
        status: attendee.status,
        eventName: "",
        description: "",
        location: "",
        date: new Date(),
        userName: "",
        userEmail: "",
        userImage: "",
        userPhone: "",
        gender: Gender.Male
    }
}

export function toAttendeeResponses(attendees: Attendee[]): AttendeeResponse[] {return attendees.map(toAttendeeResponse)}