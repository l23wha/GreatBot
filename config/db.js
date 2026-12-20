import mongoose from "mongoose";

export const connectDB=async ()=>{
     const mongodbUri=process.env.MONGODB_URI;
      if(!mongodbUri){
        console.error("Mongo db uri is note defined in environment variables");
        process.exit(1);
      }
       try{
         mongoose.connection.on("connected",()=>{
              console.log("MongoDB connected");
         });
         await mongoose.connect(mongodbUri);
       }catch(error){
           console.error("failed to connect to mongodb:",error?.message || error);
           process.exit(1);
       }
}