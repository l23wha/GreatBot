import { createOpenRouter } from "@openrouter/ai-sdk-provider";

//Connect to openrouter llm provider

export function getLanguageModel(){
     const apiKey=process.env.OPENROUTER_API_KEY;

     if(!apiKey){
         console.log("OPENROUTER_API_KEY NOT PROVIDED");

     }
      const baseURL=process.env.OPENROUTER_BASE_URL;

       const openrouter=createOpenRouter({apiKey,...apiKey(baseURL ?{baseURL}:{})});

       return openrouter(process.env.OPENROUTER_MODEL_NAME);
}