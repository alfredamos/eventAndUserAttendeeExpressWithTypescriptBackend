import {request, Request, Response} from "express";
import {ITicketService} from "../services/ITicket.service";
import {ticketService as ticketServiceProvider} from "../services/ticket.service";
import {TicketCreate, ticketCreateSchema, TicketEdit, ticketEditSchema} from "../validations/ticket.validation";
import {validateWithZodSchema} from "../validations/zodShema.validation";
import {StatusCodes} from "http-status-codes";

class TicketController {
    constructor(private ticketService: ITicketService){}

    createTicket = async (request: Request, response: Response) => {
        //----> Get the ticket from the request body.
        const ticket = request.body as TicketCreate;

        //----> Validate the ticket.
        const data = validateWithZodSchema(ticketCreateSchema, ticket)

        //----> Call the service method to create the ticket.
        const createdTicket = await this.ticketService.createTicket(data);

        //----> Return the created ticket.
        return response.status(StatusCodes.CREATED).json(createdTicket);
    }

    deleteTicketById = async (request: Request, response: Response)=> {
        //----> Get the ticket id from params.
        const id = request.params.id as string;

        //----> Call the service method to delete the ticket.
        const deletedTicket = await this.ticketService.deleteTicketById(id);

        //----> Return the deleted ticket.
        return response.status(StatusCodes.OK).json(deletedTicket);
    }

    editTicketById = async (request: Request, response: Response)=> {
        //----> Get the ticket id from params.
        const id = request.params.id as string;

        //----> Get the ticket to edit from the request body.
        const ticket = request.body as TicketEdit;

        //----> Validate the ticket to edit.
        const data = validateWithZodSchema(ticketEditSchema, ticket);

        //----> Call the service method to edit the ticket.
        const editedTicket = await this.ticketService.editTicketById(id, data);

        //----> Return the edit ticket.
        return response.status(StatusCodes.OK).json(editedTicket);
    }

    getTicketById = async (request: Request, response: Response)=> {
        //----> Get the ticket id from params.
        const id = request.params.id as string;

        //----> Call the service method to fetch the ticket.
        const fetchedTicket = await this.ticketService.deleteTicketById(id);

        //----> Return the fetched ticket.
        return response.status(StatusCodes.OK).json(fetchedTicket);
    }

    getAllTickets = async (_request: Request, response: Response) => {
        //----> Fetch all tickets from db.
        const tickets = await this.ticketService.getAllTickets();

        //----> Return the fetched tickets.
        return response.status(StatusCodes.OK).json(tickets);
    }

    getTicketsByCustomerId = async (request: Request, response: Response)=> {
        //----> Get the customer id from params.
        const customerId = request.params.customerId as string;

        //----> Call the service method to fetch tickets by customer-id.
        const fetchedTickets = await this.ticketService.getTicketsByCustomerId(customerId);

        //----> Return the fetched tickets.
        return response.status(StatusCodes.OK).json(fetchedTickets);
    }
}

export const ticketController = new TicketController(ticketServiceProvider);