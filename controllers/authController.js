import {User} from "../models/User.js"
import brcypt from "bcrypt";
import jwt from "jsonwebtoken";
import { use } from "react";
//Register a new user and return an auth token
//
export async function signup(req,res){
    const {name,email,password}=req.body;

     if(await User.exists({email})){
         return res.status(409).json({error:"An account with this email already exists"});
     }

      if(!password){
          return res.status(401).json({error:"password is required "});
      }

        const passwordHash=await brcypt.hash(password,10);
        const user=await User.create({name,email,passwordHash});

         const token=jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"7d"});

         res.cookie("token",token,{
             httpOnly:true,
             secure:process.env.NODE_ENV==="production",
             sameSite:"lax",
             path:"/",
             maxAge:7*24*60*60*1000,
         });
         res.json({
             user:{id:user._id,name:user.name,email:user.email,createdAt:user.createdAt},
             token
         });
}

// Verify user credentials and return an auth token
export async function login(req,res){
    const {email,password}=req.body;

     const user=await User.findOne({email});

     if(!user || !(await brcypt.compare(password,user.passwordHash))){
         return res.status(401).json({error:"Invalid email and password"});
     }

       

         const token=jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"7d"});

         res.cookie("token",token,{
             httpOnly:true,
             secure:process.env.NODE_ENV==="production",
             sameSite:"lax",
             path:"/",
             maxAge:7*24*60*60*1000,
         });
         res.json({
             user:{id:user._id,name:user.name,email:user.email,createdAt:user.createdAt},
             token
         });
}
// clear the auth cookie and log user out
export async function logout(_req,res){
    res.clearCookie('token',{
        httpOnly:true,
        secure:process.env.NODE_ENV==="production",
        sameSite:"lax",
        path:"/"
    });
    res.json({ok:true})
}

// Return the currently logged-in user's profile
export async function me(req,res){
     const {_id:id,name,email,createdAt}=req.user;
     res.json({user:{id,name,email,createdAt}});
}