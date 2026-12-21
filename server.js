import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config"
import { errorHandler } from "./data/assets.js";
import { connectDB } from "./config/db.js";
import authRouter from "./routes/authRoute.js";
import botRouter from "./routes/botRoutes.js";
import fileRouter from "./routes/fileRoute.js";

const app=express();


app.use(cors({origin:process.env.CLIENT_URL,credentials:true}));
app.use(cookieParser());
app.use(express.json());
app.use("/api/bots",botRouter);
app.use("/api/files",fileRouter);


app.get("/",(_req,res)=>res.send("server is live"));
app.use("/api/auth",authRouter);
 app.use(errorHandler);
 connectDB();
const port=process.env.PORT||3000;

app.listen(port,()=>{
     console.log(`Server running at http://localhost:${port}`);
})