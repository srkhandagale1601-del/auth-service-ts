import express from "express";
import authRoutes from "./modules/auth/auth.routes";
const app = express();
app.use(express.json());
app.get("/health",(req,res)=>{
    res.json({
        message: "It is running",
        success: true
    });
})
app.use("/api/v1/auth",authRoutes);
export default app;