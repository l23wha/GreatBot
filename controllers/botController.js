// list all bots belonging to the current user

import { Bot } from "../models/Bot.js";

export async function listBots(req,res){
     res.json({bots:await Bot.find({userId:req.user._id}).sort({createdAt:-1}).lean()})
}

//Get a single bot by Id for the current user
export async function getBot(req,res){
      
       const bot=await Bot.findOne({_id:req.params.id,userId:req.user._id}).lean();
     
        if(!bot) return res.status(404).json({error:"Bot not found"});
        res.json({bot});
}