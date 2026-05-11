import { CustomerUncheckedCreateInput, CustomerUncheckedUpdateInput } from "../generated/prisma/models";
import {CustomerResponse, toCustomerResponse} from "../models/customerResp.model";
import {ICustomerService} from "./ICustomer.service";
import {prisma} from "../db/prisma.db";
import catchError from "http-errors";
import {StatusCodes} from "http-status-codes";
import {CustomerWithUser} from "../models/customerWithUser.model";
import {ResponseMessage} from "../utils/responseMessage";

class CustomerService implements ICustomerService {
    async changeCustomerStatus(id: string): Promise<CustomerResponse> {
        //----> Check for existence of customer.
        const customer = await this.getCustomerById(id);

        //----> Change customer status.
        const active = !customer.active;

        //----> Update customer status in db.
        const customerResp = await prisma.customer.update({where: {id}, data: {active}, include: {user: true}});

        //----> Send back response.
        return toCustomerResponse(customerResp as CustomerWithUser);
    }

    async createCustomer(customer: CustomerUncheckedCreateInput): Promise<CustomerResponse> {
        //----> Insert the new customer in db.
        const newCustomer = await prisma.customer.create({data: customer, include: {user: true}});

        //----> Send back response.
        return toCustomerResponse(newCustomer as CustomerWithUser);
    }

    async deleteCustomerById(id: string): Promise<ResponseMessage> {
        //----> Check for existence of customer with giving id.
        const customer = await this.getOneCustomer(id);

        //----> Delete the customer with the giving id.
        const deletedCustomer = await prisma.user.delete({where: {id : customer.userId}});

        //----> Send back response.
        return new ResponseMessage("Customer deleted successfully!", "success", StatusCodes.OK);
    }

    async editCustomerById(id: string, customer: CustomerUncheckedUpdateInput): Promise<CustomerResponse> {
        //----> Check for existence of customer with giving id.
        await this.getOneCustomer(id);

        //----> Update the customer info in db.
        const editedCustomer = await prisma.customer.update({where: {id}, data: {...customer, id: id}, include: {user: true}});

        //----> Send back response.
        return toCustomerResponse(editedCustomer as CustomerWithUser);
    }

    async getCustomerById(id: string): Promise<import("../models/customerResp.model").CustomerResponse> {
       //----> fetch the customer with the giving id.
        const customer = await this.getOneCustomer(id);

        //----> Send back response.
        return toCustomerResponse(customer as CustomerWithUser);
    }

    async getActiveCustomers(): Promise<CustomerResponse[]> {
        //----> Fetch all active customers.
        const customers = await prisma.customer.findMany({where: {active: true}, include: {user: true}});

        //----> Send back response.
        return customers?.map((customer) => toCustomerResponse(customer as CustomerWithUser));
    }

    async getAllCustomers(): Promise<CustomerResponse[]> {
        //----> Fetch all customers.
        const customers = await prisma.customer.findMany({include: {user: true}});

        //----> Send back response.
        return customers?.map((customer) => toCustomerResponse(customer as CustomerWithUser));
    }

    async getCustomerByUserId(userId: string): Promise<CustomerResponse> {
        //----> Fetch customer with the giving user-id.
        const customer = await prisma.customer.findUnique({where: {userId: userId}, include: {user: true}});

        //----> Send back response.
        return toCustomerResponse(customer as CustomerWithUser);
    }

    async getInactiveCustomers(): Promise<CustomerResponse[]> {
        //----> Fetch all inactive customers.
        const customers = await prisma.customer.findMany({where: {active: false}, include: {user: true}});

        //----> Send back response.
        return customers?.map((customer) => toCustomerResponse(customer as CustomerWithUser));
    }

    private async getOneCustomer(id: string) {
        //----> Fetch customer with the giving id.
        const customer = await prisma.customer.findUnique({where: {id: id}, include: {user: true}});

        //----> Check for null customer.
        if (!customer) throw catchError(StatusCodes.NOT_FOUND, "Customer not found in db!");

        //----> Send back response.
        return customer;
    }

}

export const customerService = new CustomerService();