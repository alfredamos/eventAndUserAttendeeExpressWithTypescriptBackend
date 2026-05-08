import {Status} from "../generated/prisma/enums";
import {AttendeeRequest, AttendeeResponse} from "../dto/attendeeRequest.dto";

export interface IAttendeeService {
    createAttendee(request: AttendeeRequest) : Promise<AttendeeResponse>;
    deleteAttendeeById(eventId: string, userId: string) : Promise<void>;
    editAttendeeById(eventId: string, userId: string, request: AttendeeRequest): Promise<void>;
    getAttendeeById(eventId: string, userId: string) : Promise<AttendeeResponse>;
    getAllAttendees(): Promise<AttendeeResponse[]>;
    getAttendeesByEventId(eventId: string): Promise<AttendeeResponse[]>;
    getAttendeesByEventIdAndUserId(eventId: string, userId: string): Promise<AttendeeResponse[]>;
    getAttendeesByUserId(userId: string): Promise<AttendeeResponse[]>;
    getAttendeesByStatus(status: Status): Promise<AttendeeResponse[]>;
}