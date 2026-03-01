import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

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


//----> Listening port.
app.listen(Port, () => console.log(`App is listening on ${Port}...`));
