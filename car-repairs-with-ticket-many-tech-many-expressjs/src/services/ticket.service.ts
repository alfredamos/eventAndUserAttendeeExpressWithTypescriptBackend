import { TicketUncheckedCreateInput, TicketUncheckedUpdateInput } from "../generated/prisma/models";
import {TicketResponse, toTicketResponse} from "../models/ticketResponse.model";
import {ITicketService} from "./ITicket.service";
import {prisma} from "../db/prisma.db";
import {TicketWithCustomer} from "../models/ticketWithCustomer";
import catchError from "http-errors";
import {StatusCodes} from "http-status-codes";

class TicketService implements ITicketService {
    async createTicket(request: TicketUncheckedCreateInput): Promise<TicketResponse> {
        //----> Insert the ticket in the database
        const newTicket = await prisma.ticket.create({data: request, include: {customer: {include: {user: true}}}});

        //----> Send back response.
        return toTicketResponse(newTicket as TicketWithCustomer);
    }

    async deleteTicketById(id: string): Promise<TicketResponse> {
        //----> Check for existence of ticket with giving id.
        await this.getOneTicket(id);

        //----> Delete the ticket with the giving id.
        const deletedTicket = await prisma.ticket.delete({where: {id}, include: {customer: {include: {user: true}}}});

        //----> Send back response.
        return toTicketResponse(deletedTicket as TicketWithCustomer);
    }

    async editTicketById(id: string, request: TicketUncheckedUpdateInput): Promise<TicketResponse> {
        //----> Check for existence of ticket with giving id.
        await this.getOneTicket(id);

        //----> Update the ticket info in db.
        const editedTicket = await prisma.ticket.update({where: {id}, data: {...request, id: id}, include: {customer: {include: {user: true}}}});

        //----> Send back response.
        return toTicketResponse(editedTicket as TicketWithCustomer);

    }

    async getAllTickets(): Promise<TicketResponse[]> {
        //----> Fetch all tickets.
        const tickets = await prisma.ticket.findMany({include: {customer: {include: {user: true}}}});

        //----> Send back response.
        return tickets?.map((ticket) => toTicketResponse(ticket as TicketWithCustomer));
    }

    async getTicketById(id: string): Promise<TicketResponse> {
        //----> fetch the ticket with the giving id.
        const ticket = await this.getOneTicket(id);

        //----> Send back response.
        return toTicketResponse(ticket as TicketWithCustomer);
    }

    async getTicketsByCustomerId(customerId: string): Promise<TicketResponse[]> {
        //----> Fetch all tickets with the giving customer id.
        const tickets = await prisma.ticket.findMany({where: {customerId}, include: {customer: {include: {user: true}}}});

        //----> Send back response.
        return tickets?.map((ticket) => toTicketResponse(ticket as TicketWithCustomer));
    }

    private async getOneTicket(id: string) {
        //----> Fetch ticket with the giving id.
        const ticket = await prisma.ticket.findUnique({where: {id: id}, include: {customer: {include: {user: true}}}});

        //----> Check for null ticket.
        if (!ticket) throw catchError(StatusCodes.NOT_FOUND, "Ticket not found in db!");

        //----> Send back response.
        return ticket;
    }
}

export const ticketService = new TicketService();