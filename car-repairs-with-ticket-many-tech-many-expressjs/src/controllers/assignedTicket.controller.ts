import { Request, Response } from "express";
import {assignedTicketService as assignedTicketServiceProvider} from "../services/assignedTicket.service";
import {IAssignedTicketService} from "../services/IAssignedTicket.service";
import {StatusCodes} from "http-status-codes";
import {
    AssignedTicketCreate,
    assignedTicketCreateSchema,
    AssignedTicketEdit, assignedTicketEditSchema
} from "../validations/assignedTicket.validation";
import {validateWithZodSchema} from "../validations/zodShema.validation";
import {authService as authServiceProvider} from "../services/auth.service";
import {IAuthService} from "../services/IAuth.service";

class AssignedTicketController {
    constructor(private assignedTicketService: IAssignedTicketService, private authService: IAuthService){}

    changeAssignedTicketStatus = async (request: Request, response: Response) => {
        //----> Get the techId and ticketId from the request body.
        const techId = request.params?.techId as string;
        const ticketId = request.params?.ticketId as string;

        //----> Call the service method to change the status of the ticket.
        const result = await this.assignedTicketService.changeAssignedTicketStatus(techId, ticketId);

        //----> Send back response.
        response.status(StatusCodes.OK).json(result);
    }

    createAssignedTicket = async (request: Request, response: Response) => {
        //----> Get the assigned-ticket data from the request body.
        const assignedTicketCreate = request.body as AssignedTicketCreate;

        //----> Get the user session.
        const session = this.authService.getUserSession(request);
        assignedTicketCreate.assignBy = session.name;

        //----> Validate the assigned-ticket data.
        const data = validateWithZodSchema(assignedTicketCreateSchema, assignedTicketCreate);


        //----> Insert the new-assigned-ticket.
        const result = await this.assignedTicketService.createAssignedTicket(data);

        //----> Send back response.
        response.status(StatusCodes.CREATED).json(result);
    }

    deleteAssignedTicketById = async (request: Request, response: Response) => {
        //----> Get the techId and ticketId from the request body.
        const techId = request.params?.techId as string;
        const ticketId = request.params?.ticketId as string;

        //----> Call the service method to delete the assigned-ticket.
        const result = await this.assignedTicketService.deleteAssignedTicketById(techId, ticketId);

        //----> Send back response.
        response.status(StatusCodes.OK).json(result);
    }

    editAssignedTicketById = async (request: Request, response: Response) => {
        //----> Get the techId and ticketId from the request body.
        const techId = request.params?.techId as string;
        const ticketId = request.params?.ticketId as string;

        //----> Get the assigned-ticket data from the request body.
        const assignedTicketEdit = request.body as AssignedTicketEdit;

        //----> Get the user session.
        const session = this.authService.getUserSession(request);
        assignedTicketEdit.assignBy = session.name;

        //----> Validate the assigned-ticket data.
        const data = validateWithZodSchema(assignedTicketEditSchema, assignedTicketEdit);

        //----> Call the service method to edit the assigned-ticket.
        const result = await this.assignedTicketService.editAssignedTicketById(techId, ticketId, data);

        //----> Send back response.
        response.status(StatusCodes.OK).json(result);
    }

    getAssignedTicketById = async (request: Request, response: Response) => {
        //----> Get the techId and ticketId from the request body.
        const techId = request.params?.techId as string;
        const ticketId = request.params?.ticketId as string;

        //----> Call the service method to get the assigned-ticket.
        const result = await this.assignedTicketService.getAssignedTicketById(techId, ticketId);

        //----> Send back response.
        response.status(StatusCodes.OK).json(result);
    }

    getAssignedTicketByTechId = async (request: Request, response: Response) => {
        //----> Get the techId from the request body.
        const techId = request.params?.techId as string;

        console.log("In getAssignedTicketByTechId: ", techId, "")

        //----> Call the service method to get tickets by tech-id.
        const result = await this.assignedTicketService.getAssignedTicketsByTechId(techId);

        //----> Send back response.
        response.status(StatusCodes.OK).json(result);
    }

    getAssignedTicketByTicketId = async (request: Request, response: Response) => {
        //----> Get the techId from the request body.
        const ticketId = request.params?.ticketId as string;

        //----> Call the service method to get tickets by ticket-id.
        const result = await this.assignedTicketService.getAssignedTicketsByTicketId(ticketId);

        //----> Send back response.
        response.status(StatusCodes.OK).json(result);
    }

    getAllAssignedTickets = async (_request: Request, response: Response) => {
        //----> Call the service method to get all assigned tickets.
        const result = await this.assignedTicketService.getAllAssignedTicket();

        //----> Send back response.
        response.status(StatusCodes.OK).json(result);
    }

    getCompletedAssignedTickets = async (_request: Request, response: Response) => {
        //----> Call the service method to get all completed assigned tickets.
        const result = await this.assignedTicketService.getCompletedAssignedTicket();

        //----> Send back response.
        response.status(StatusCodes.OK).json(result);
    }

    getIncompletedAssignedTickets = async (_request: Request, response: Response) => {
        //----> Call the service method to get all incompleted assigned tickets.
        const result = await this.assignedTicketService.getInCompletedAssignedTicket();

        //----> Send back response.
        response.status(StatusCodes.OK).json(result);
    }
}

export const assignedTicketController = new AssignedTicketController(assignedTicketServiceProvider, authServiceProvider);