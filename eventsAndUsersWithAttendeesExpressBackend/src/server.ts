import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoute from "./routes/auth.route";
import notFoundRouteMiddleware from "./middlewares/notFoundRoute.middleware";
import globalErrorHandlerMiddleware from "./middlewares/globalErrorHandler.middleware";
import {authenticationMiddleware} from "./middlewares/authentication.middleware";
import tokenRoute from "./routes/token.route";
import eventRoute from "./routes/event.route";
import attendeeRoute from "./routes/attendee.route";
import userRoute from "./routes/user.route";

dotenv.config();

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

//----> Attendees routes.
app.use("/api/attendees", attendeeRoute);

//----> Auth routes.
app.use("/api/auth", authRoute);

//----> Event routes.
app.use("/api/events", eventRoute);

//----> Token routes.
app.use("/api/tokens", tokenRoute);

//----> User routes.
app.use("/api/users", userRoute);

//----> Not found routes and error middleware.
app.use(notFoundRouteMiddleware);
app.use(globalErrorHandlerMiddleware);

//----> Listening port.
app.listen(Port, () => console.log(`App is listening on ${Port}...`));
