import express from "express"
import mongoose from "mongoose";
import dotenv from "dotenv"
import bodyParser from "body-parser";
import TaksRouter from "./Routes/TaskRoute.js"
dotenv.config();

const app  = express();

mongoose.connect(process.env.URL).then((result)=>{
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({extended:true}));
    app.use("/task" , TaksRouter);
    app.listen(process.env.port , ()=>{
         console.log("Server Started ")
    })

}).catch((err)=>{
    console.log(err);
    console.log("DataBase is not connected");
})