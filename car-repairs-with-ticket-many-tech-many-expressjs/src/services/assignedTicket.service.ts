import { AssignedTicketUncheckedCreateInput, AssignedTicketUncheckedUpdateInput } from "../generated/prisma/models";
import {
    AssignedTicketRequest,
    AssignedTicketResponse,
    toAssignedTicketResponse
} from "../models/assignedTicketResponse.model";
import {IAssignedTicketService} from "./IAssignedTicket.service";
import {prisma} from "../db/prisma.db";
import catchError from "http-errors";
import {StatusCodes} from "http-status-codes";
import {Status} from "../generated/prisma/enums";

class AssignedTicketService implements IAssignedTicketService {
    async changeAssignedTicketStatus(techId: string, ticketId: string): Promise<AssignedTicketResponse> {
        //----> Fetch the assigned ticket by techId and ticketId
        const assignedTicket = await this.getOneAssignedTicket(techId, ticketId);

        //----> Change assigned-ticket status.
        const completed = !assignedTicket.completed;
        const status = completed ? Status.Closed : Status.Open;

        //----> Update assigned-ticket status in db.
        const updatedAssignedTicket = await prisma.assignedTicket.update({where: {techId_ticketId: {techId, ticketId}}, data: {completed, status}, include: {ticket: {include: {customer: {include: {user: true}}}}, tech: {include: {user: true}}}});

        //----> Send back response.
        return toAssignedTicketResponse(updatedAssignedTicket as AssignedTicketRequest)
    }

    async createAssignedTicket(request: AssignedTicketUncheckedCreateInput): Promise<AssignedTicketResponse> {
        //----> Insert the new assigned ticket in db.
        const newAssignedTicket = await prisma.assignedTicket.create({data: request, include: {ticket: {include: {customer: {include: {user: true}}}}, tech: {include: {user: true}}}});

        //----> Send back response.
        return toAssignedTicketResponse(newAssignedTicket as AssignedTicketRequest);
    }

    async deleteAssignedTicketById(techId: string, ticketId: string): Promise<AssignedTicketResponse> {
        //----> Check if assigned ticket exists.
        await this.getOneAssignedTicket(techId, ticketId);

        //----> Delete the assigned ticket with the giving id.
        const deletedAssignedTicket = await prisma.assignedTicket.delete({where: {techId_ticketId: {techId, ticketId}}, include: {ticket: {include: {customer: {include: {user: true}}}}, tech: {include: {user: true}}}});

        //----> Send back response.
        return toAssignedTicketResponse(deletedAssignedTicket as AssignedTicketRequest);
    }

    async editAssignedTicketById(techId: string, ticketId: string, request: AssignedTicketUncheckedUpdateInput): Promise<AssignedTicketResponse> {
        //----> Check if assigned ticket exists.
        await this.getOneAssignedTicket(techId, ticketId);

        //----> Update the assigned ticket info in db.
        const editedAssignedTicket = await prisma.assignedTicket.update({where: {techId_ticketId: {techId, ticketId}}, data: {...request, techId, ticketId}, include: {ticket: {include: {customer: {include: {user: true}}}}, tech: {include: {user: true}}}});

        //----> Send back response.
        return toAssignedTicketResponse(editedAssignedTicket as AssignedTicketRequest);
    }

    async getAssignedTicketById(techId: string, ticketId: string): Promise<AssignedTicketResponse> {
        //----> Fetch the assigned ticket by techId and ticketId
        const assignedTicket = await this.getOneAssignedTicket(techId, ticketId);

        //----> Send back response.
        return toAssignedTicketResponse(assignedTicket as AssignedTicketRequest);
    }

    async getAllAssignedTicket(): Promise<AssignedTicketResponse[]> {
        //----> Fetch all assigned tickets.
        const assignedTickets = await prisma.assignedTicket.findMany({include: {ticket: {include: {customer: {include: {user: true}}}}, tech: {include: {user: true}}}});

        //----> Send back response.
        return assignedTickets.map((assignedTicket) => toAssignedTicketResponse(assignedTicket as AssignedTicketRequest));
    }

    async getAssignedTicketsByTechId(techId: string): Promise<AssignedTicketResponse[]> {
        //----> Fetch all assigned tickets by techId.
        const assignedTickets = await prisma.assignedTicket.findMany({where: {techId}, include: {ticket: {include: {customer: {include: {user: true}}}}, tech: {include: {user: true}}}});

        //----> Send back response.
        return assignedTickets.map((assignedTicket) => toAssignedTicketResponse(assignedTicket as AssignedTicketRequest));

    }

    async getAssignedTicketsByTicketId(ticketId: string): Promise<AssignedTicketResponse[]> {
        //----> Fetch all assigned tickets by techId.
        const assignedTickets = await prisma.assignedTicket.findMany({where: {ticketId}, include: {ticket: {include: {customer: {include: {user: true}}}}, tech: {include: {user: true}}}});

        //----> Send back response.
        return assignedTickets.map((assignedTicket) => toAssignedTicketResponse(assignedTicket as AssignedTicketRequest));
    }

    async getCompletedAssignedTicket(): Promise<AssignedTicketResponse[]> {
        //----> Fetch all assigned tickets by techId.
        const assignedTickets = await prisma.assignedTicket.findMany({where: {completed: true}, include: {ticket: {include: {customer: {include: {user: true}}}}, tech: {include: {user: true}}}});

        //----> Send back response.
        return assignedTickets.map((assignedTicket) => toAssignedTicketResponse(assignedTicket as AssignedTicketRequest));
    }

    async getInCompletedAssignedTicket(): Promise<AssignedTicketResponse[]> {
        //----> Fetch all assigned tickets by techId.
        const assignedTickets = await prisma.assignedTicket.findMany({where: {completed: false}, include: {ticket: {include: {customer: {include: {user: true}}}}, tech: {include: {user: true}}}});

        //----> Send back response.
        return assignedTickets.map((assignedTicket) => toAssignedTicketResponse(assignedTicket as AssignedTicketRequest));
    }

    private async getOneAssignedTicket(techId: string, ticketId: string) {
        //----> Fetch the assigned ticket by techId and ticketId
        const assignedTicket = await prisma.assignedTicket.findUnique({where: {techId_ticketId: {techId, ticketId}}, include: {ticket: {include: {customer: {include: {user: true}}}}, tech: {include: {user: true}}}});

        //----> Check if assigned ticket exists.
        if(!assignedTicket) throw catchError(StatusCodes.NOT_FOUND, "Assigned ticket not found!");

        //----> Return assigned ticket.
        return assignedTicket;
    }
}

export const assignedTicketService = new AssignedTicketService();