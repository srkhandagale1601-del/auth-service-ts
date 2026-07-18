import express from "express";
import authRoutes from "./modules/auth/auth.routes";
import erroHandler from "./middlewares/errorHandler";
const app = express();
app.use(express.json());
app.get("/health",(req,res)=>{
    res.json({
        message: "It is running",
        success: true
    });
})
app.use("/api/v1/auth",authRoutes);
app.use(erroHandler);
export default app;