import { TechnicianUncheckedCreateInput, TechnicianUncheckedUpdateInput } from "../generated/prisma/models";
import {TechnicianResponse, toTechnicianResponse} from "../models/technicianResp.model";
import {ITechnicianService} from "./ITechnician.service";
import {prisma} from "../db/prisma.db";
import {StatusCodes} from "http-status-codes";
import catchError from "http-errors";

class TechnicianService implements ITechnicianService {
    getTechniciansBySpecialty(specialty: string): Promise<TechnicianResponse[]> {
        throw new Error("Method not implemented.");
    }
    async createTechnician(request: TechnicianUncheckedCreateInput): Promise<TechnicianResponse> {
        //----> Insert the new technician into the database.
        const technician = await prisma.technician.create({data: request, include: {user: true}});

        //----> Send back response.
        return toTechnicianResponse(technician)
    }

    async deleteTechnicianById(id: string): Promise<TechnicianResponse> {
        //----> Get technician by id.
        await this.getOneTechnician(id);

        //----> Delete technician by giving id.
        const deletedTechnician = await prisma.technician.delete({where: {id}, include: {user: true}});

        //----> Send back response.
        return toTechnicianResponse(deletedTechnician);
    }

    async editTechnicianById(id: string, request: TechnicianUncheckedUpdateInput): Promise<TechnicianResponse> {
        //----> Get technician by id.
        await this.getOneTechnician(id);

        //----> Edit technician by id.
        const editedTechnician = await prisma.technician.update({where: {id}, data: {...request}, include: {user: true}});

        //----> Send back response.
        return toTechnicianResponse(editedTechnician);
    }

    async getAllTechnicians(): Promise<TechnicianResponse[]> {
        //----> Fetch all technicians.
        const technicians = await prisma.technician.findMany({include: {user: true}});

        //----> Send back response.
        return technicians.map(toTechnicianResponse);
    }

    async getTechnicianById(id: string): Promise<TechnicianResponse> {
        //----> Fetch technician by id.
        const technician = await this.getOneTechnician(id);

        //----> Send back response.
        return toTechnicianResponse(technician);
    }

    async getTechnicianBySpecialty(specialty: string): Promise<TechnicianResponse[]> {
        //----> Fetch all technicians.

        const technicians = await prisma.technician.findMany({where: {specialty}, include: {user: true}});

        //----> Send back response.
        return technicians.map(toTechnicianResponse);
    }

    async getTechnicianByUserId(userId: string): Promise<TechnicianResponse> {
        const technician = await prisma.technician.findUnique({where: {userId}, include: {user: true}});

        //----> Check for null technician.
        if (!technician) throw catchError(
            {statusCode: StatusCodes.NOT_FOUND, message: "Technician not found"},
        )

        //----> Send back response.
        return toTechnicianResponse(technician);
    }

    private async getOneTechnician(id: string) {
        //----> Get technician by id.
        const technician = await prisma.technician.findUnique({where: {id}, include: {user: true}});

        //----> Check for null technician.
        if (!technician) throw catchError(StatusCodes.NOT_FOUND, "Technician not found");

        //----> Return technician.
        return technician;
    }

}

export const technicianService = new TechnicianService();