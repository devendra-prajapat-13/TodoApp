import { response } from "express";
import { TODO } from "../Model/Todo.js";

// create a new task 
export const newTask = async(request , response , next)=>{
     try{
           let task = await TODO.create(request.body);

           if(!task)
           {
               return response.status(401).json({error:"Task is not created "});
           }
           
           return response.status(201).json({message:"Task is created ",task});
        }
        catch(err)
        {
             console.log(err);
             return response.status(501).json({error:"Internal server error"});
        }
}

export const getAllTask =async(request , response , next)=>{
      try{
           let allTask = await TODO.find();
           if(!allTask)
           {
              return response.status(401).json({error:"Task is not found"});
           } 
           return response.status(201).json({message:"all task are found " ,allTask});
      }
      catch(err){
         console.log(err);
         return response.status(501).json({error:"Internal server error"});
      }
}

export const findByID = async (request , response , next)=>{
     try{
          let id = request.params.id;
     
          let findById = await TODO.findById({_id:id});
          if(!findById){
              return response.status(401).json({error:"Task is not found by this Id"});
          }
          
          return response.status(201).json({message:"Task found by this id " ,findById});
     }
     catch(err){
         console.log(err);
         return response.status(501).json({message:"Internal error server "});
     }
}

export const UpadateTask = async (request  ,response  , next)=>{
     try{
          let {id} = request.params;
          let UpadateTask = await TODO.updateOne({_id:id} , {$set:request.body})
          if(!UpadateTask)
          {
             return response.status(401).json({error:"Task is not updated "});
          }
          return response.status(201).json({message:"Task is Updated " ,UpadateTask});
     }
     catch(err)
     {
         console.log(err);
         return response.status(501).json({error:"Internal server error "});
     }
}