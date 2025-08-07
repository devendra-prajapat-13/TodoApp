import express from "express";
import { newTask , getAllTask, findByID, UpadateTask} from "../Controller/taskController.js";

const route = express.Router();

route.post("/newTask" , newTask);
route.get("/findAll" , getAllTask);
route.get("/findById/:id" ,findByID);
route.patch("/update/:id" , UpadateTask )
export default route;

