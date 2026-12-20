import mongoose from "mongoose";


const botSchema=new mongoose.Schema({

},{timestamps:true});


export const Bot=mongoose.model('Bot',botSchema);