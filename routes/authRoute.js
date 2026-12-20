import {Router}  from "express";
import { login, logout, signup } from "../controllers/authController";
import { requireAuth } from "../middleware/auth";


const authRouter=Router();

authRouter.post("/signup",signup);
authRouter.post("/login",login);
authRouter.post("/logout",requireAuth,logout);
authRouter.post("/me",requireAuth,me);


export default authRouter;