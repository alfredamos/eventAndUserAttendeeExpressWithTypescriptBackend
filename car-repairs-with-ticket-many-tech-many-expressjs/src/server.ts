import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import routeNotFoundMiddleware from "./middlewares/routeNotFoundMiddleware";
import errorHandlerMiddleware from "./middlewares/errorHandlerMiddleware";
import authRoute from "./routes/auth.route";
import authenticationMiddleware from "./middlewares/authenticationMiddleware";
import userRoute from "./routes/user.route";
import customerRoute from "./routes/customer.route";
import ticketRoute from "./routes/ticket.route";
import technicianRoute from "./routes/technician.route";
import assignedTicketRoute from "./routes/assignedTicket.route";

dotenv.config({override: true, quiet: true});

//----> Initialize express app.
const app = express();

//----> Get the port number from the environment from a file.
const Port = process.env.PORT || 5000;

//----> Parse cookie.
app.use(cookieParser());

//----> Activate cors.
app.use(
    cors({
        credentials: true,
        origin: ["http://localhost:4200", "http://localhost:5173"],
    })
);

//----> Not url encoded
app.use(express.urlencoded({ extended: false }));

//----> Allow json
app.use(express.json());

//----> Authenticate user.
app.use(authenticationMiddleware);

//----> Assigned ticket routes.
app.use("/api/assign-tickets", assignedTicketRoute);

//----> Auth routes.
app.use("/api/auth", authRoute);

//----> Customer routes.
app.use("/api/customers", customerRoute);

//----> Technician routes.
app.use("/api/technicians", technicianRoute);

//----> Ticket routes.
app.use("/api/tickets", ticketRoute);

//----> User routes.
app.use("/api/users", userRoute);

//----> Check for not existing routes.
app.use(routeNotFoundMiddleware);

//----> Global error handler.
app.use(errorHandlerMiddleware);

//----> Listening port.
app.listen(Port, () => console.log(`App is listening on ${Port}...`));
