import { Router } from "express";
import {idMiddleware} from "../middlewares/idCheckMiddleware";
import {customerController} from "../controllers/customer.controller";

const router = Router();

router.param("id", idMiddleware);

router.route("/")
    .get(customerController.getAllCustomers)
    .post(customerController.createCustomer);

router.route("/change-status/:id")
    .patch(customerController.changeCustomerStatus);

router.route("/:id")
    .delete(customerController.deleteCustomerById)
    .get(customerController.getCustomerById)
    .patch(customerController.editCustomerById);

router.route("/by-user-id/:userId")
    .get(customerController.getCustomerByUserId);

router.route("/all/active")
    .get(customerController.getActiveCustomers);

router.route("/all/inactive")
    .get(customerController.getInactiveCustomers);


export default router;