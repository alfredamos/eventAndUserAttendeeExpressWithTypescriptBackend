import {CustomerUncheckedCreateInput, CustomerUncheckedUpdateInput} from "../generated/prisma/models/Customer";
import {CustomerResponse} from "../models/customerResp.model";
import {ResponseMessage} from "../utils/responseMessage";

export interface ICustomerService {
    changeCustomerStatus(id: string): Promise<CustomerResponse>;
    createCustomer(customer: CustomerUncheckedCreateInput): Promise<CustomerResponse>;
    deleteCustomerById(id: string): Promise<ResponseMessage>;
    editCustomerById(id: string, customer: CustomerUncheckedUpdateInput): Promise<CustomerResponse>;
    getCustomerById(id: string): Promise<CustomerResponse>;
    getActiveCustomers(): Promise<CustomerResponse[]>;
    getAllCustomers(): Promise<CustomerResponse[]>;
    getCustomerByUserId(id: string): Promise<CustomerResponse>;
    getInactiveCustomers(): Promise<CustomerResponse[]>;
}