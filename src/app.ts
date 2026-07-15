import express from "express";
import { success } from "zod";

const app = express();
app.get("/health",(req,res)=>{
    res.json({
        message: "It is running",
        success: true
    });
})

export default app;