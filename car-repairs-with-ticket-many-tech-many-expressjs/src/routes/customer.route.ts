import { Router } from "express";
import {idValidationMiddleware} from "../middlewares/idValidationCheckMiddleware";
import {customerController} from "../controllers/customer.controller";
import {userIdValidationMiddleware} from "../middlewares/userIdValidationCheckMiddleware";
import {authorizationMiddleware} from "../middlewares/authorizationMiddleware";
import authenticationMiddleware from "../middlewares/authenticationMiddleware";
import {ownerCheckByUserIdMiddleware} from "../middlewares/ownerCheckByUserIdMiddleware";

const router = Router();

router.param("id", idValidationMiddleware);
router.param("userId", userIdValidationMiddleware);

router.route("/")
    .get(authorizationMiddleware, customerController.getAllCustomers)
    .post(customerController.createCustomer);

router.route("/change-status/:id")
    .patch(authorizationMiddleware, customerController.changeCustomerStatus);

router.route("/:id")
    .delete(authorizationMiddleware, customerController.deleteCustomerById)
    .get(customerController.getCustomerById)
    .patch(customerController.editCustomerById);

router.route("/by-user-id/:userId")
    .get(ownerCheckByUserIdMiddleware, customerController.getCustomerByUserId);

router.route("/all/active")
    .get(authorizationMiddleware, customerController.getActiveCustomers);

router.route("/all/inactive")
    .get(authorizationMiddleware, customerController.getInactiveCustomers);


export default router;