import {request, Request, Response} from "express";
import {customerService as customerServiceProvider} from "../services/customer.service";
import {ICustomerService} from "../services/ICustomer.service";
import {StatusCodes} from "http-status-codes";
import {Customer} from "../generated/prisma/client";
import {
    CustomerCreate,
    customerCreateSchema,
    CustomerEdit,
    customerEditSchema
} from "../validations/customer.validation";
import {validateWithZodSchema} from "../validations/zodShema.validation";

class CustomerController {
    constructor(private customerService: ICustomerService){}

    changeCustomerStatus = async (request: Request, response: Response)=> {
        //----> Get the customer id from params.
        const id = request.params.id as string;

        //----> Change the customer status.
        const result = await this.customerService.changeCustomerStatus(id);

        //----> Return the result.
        response.status(StatusCodes.OK).json(result);
    }

    createCustomer = async (request: Request, response: Response) => {
        //----> Get the customer payload from the request body.
        const customerToCreate = request.body as CustomerCreate;

        //----> Validate the customer payload.
        const data = validateWithZodSchema(customerCreateSchema, customerToCreate);

        //----> Insert the new customer into the database.
        const result = await this.customerService.createCustomer(data);

        //----> Return the result.
        response.status(StatusCodes.OK).json(result);
    }

    deleteCustomerById = async (request: Request, response: Response)=> {
        //----> Get the customer id from params.
        const id = request.params.id as string;

        //----> Delete the customer from the database.
        const result = await this.customerService.deleteCustomerById(id);

        //----> Return the result.
        response.status(StatusCodes.OK).json(result);
    }

    editCustomerById = async (request: Request, response: Response)=> {
        //----> Get the customer id from params.
        const id = request.params.id as string;

        //----> Get the customer payload from the request body.
        const customerToEdit = request.body as CustomerEdit;

        //----> Validate the customer payload.
        const data = validateWithZodSchema(customerEditSchema, customerToEdit);

        //----> Edit the customer in the database.
        const result = await this.customerService.editCustomerById(id, data);

        //----> Return the result.
        response.status(StatusCodes.OK).json(result);
    }

    getCustomerById = async (request: Request, response: Response)=> {
        //----> Get the customer id from params.
        const id = request.params.id as string;

        //----> Fetch the customer with the giving id from the database.
        const result = await this.customerService.getCustomerById(id);

        //----> Return the result.
        response.status(StatusCodes.OK).json(result);
    }

    getActiveCustomers = async (_request: Request, response: Response)=> {
        //----> Fetch all active customers from the database.
        const result = await this.customerService.getActiveCustomers()

        //----> Return the result.
        response.status(StatusCodes.OK).json(result);
    }

    getAllCustomers = async (_request: Request, response: Response)=> {
        //----> Fetch all customers from the database.
        const result = await this.customerService.getAllCustomers()

        //----> Return the result.
        response.status(StatusCodes.OK).json(result);
    }

    getCustomerByUserId = async (request: Request, response: Response)=> {
        //----> Get the user id from params.
        const userId = request.params.userId as string;

        //----> Fetch the customer with the giving user-id from the database.
        const result = await this.customerService.getCustomerByUserId(userId)

        //----> Return the result.
        response.status(StatusCodes.OK).json(result);
    }

    getInactiveCustomers = async (_request: Request, response: Response)=> {
        //----> Fetch all inactive customers from the database.
        const result = await this.customerService.getInactiveCustomers()

        //----> Return the result.
        response.status(StatusCodes.OK).json(result);
    }
}

export const customerController = new CustomerController(customerServiceProvider);