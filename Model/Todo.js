import mongoose from "mongoose";

const TodoSchema = mongoose.Schema({
     title:{
         type:String,
         required:true
     },
     completed:{
        type:Boolean,
        default:false
     }   
});

export const TODO = mongoose.model("Todo" , TodoSchema);
