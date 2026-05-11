import {request, Request, Response} from "express";
import { technicianService as technicianServiceProvider} from "../services/technician.service";
import {ITechnicianService} from "../services/ITechnician.service";
import {Technician} from "../generated/prisma/client";
import {validateWithZodSchema} from "../validations/zodShema.validation";
import {technicianCreateSchema, technicianEditSchema} from "../validations/technician.validation";
import {StatusCodes} from "http-status-codes";

class TechnicianController {
    constructor(private technicianService: ITechnicianService){}

    createTechnician = async (req: Request, res: Response) => {
       //----> Get the technician payload from the request body.
       const technician = req.body as Technician;

       //----> Validate the technician payload.
        const data = validateWithZodSchema(technicianCreateSchema, technician);

       //----> Call the technician service to create a new technician.
       const newTechnician = await this.technicianService.createTechnician(data);

       //----> Return the new technician.
       res.status(StatusCodes.CREATED).json(newTechnician);
    }

    deleteTechnicianById = async (request:Request, response: Response) => {
        //----> Get the technician id from params.
       const id = request.params.id as string;

       //----> Call the technician service to delete the technician.
       const deletedTechnician = await this.technicianService.deleteTechnicianById(id);

       //----> Return the deleted technician.
       response.status(StatusCodes.OK).json(deletedTechnician);
    }

    editTechnicianById = async (request: Request, response: Response) => {
        //----> Get the technician id from params.
       const id = request.params.id as string;

       //----> Get the technician payload from the request body.
       const technician = request.body as Technician;

       //----> Validate the technician payload.
       const data = validateWithZodSchema(technicianEditSchema, technician);

       //----> Call the technician service to edit the technician.
       const editedTechnician = await this.technicianService.editTechnicianById(id, data);

       //----> Return the edited technician.
       response.status(StatusCodes.OK).json(editedTechnician);
    }

    getTechnicianById = async (request: Request, response: Response) => {
        //----> Get the technician id from params.
        const id = request.params.id as string;

        //----> Call the technician service to fetch the technician.
        const fetchedTechnician = await this.technicianService.getTechnicianById(id);

        //----> Return the fetched technician.
        response.status(StatusCodes.OK).json(fetchedTechnician);
    }

    getAllTechnicians = async (_request: Request, response: Response) => {
        //----> Call the technician service to fetch all technicians.
        const technicians = await this.technicianService.getAllTechnicians();

        //----> Return the fetched technicians.
        response.status(StatusCodes.OK).json(technicians);
    }

    getTechniciansBySpecialty = async (request: Request, response: Response) => {
        //----> Get the specialty from the request params.
        const specialty = request.params.specialty as string;

        //----> Call the technician service to fetch technicians by specialty.
        const technicians = await this.technicianService.getTechniciansBySpecialty(specialty);

        //----> Return the fetched technicians.
        response.status(StatusCodes.OK).json(technicians);
    }

    getTechniciansByUserId = async (request: Request, response: Response) => {
        //----> Get the id from the request params.
        const userId = request.params.userId as string;

        //----> Call the technician service to fetch technicians by user-id.
        const technicians = await this.technicianService.getTechnicianByUserId(userId);

        //----> Return the fetched technicians.
        response.status(StatusCodes.OK).json(technicians);
    }
}

export const technicianController = new TechnicianController(technicianServiceProvider);