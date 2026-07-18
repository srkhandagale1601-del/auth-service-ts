import authService from "./auth.service";
import { Request,Response } from "express";
import registerSchema from "./auth.validation";
class AuthController {
  async register(req:Request, res:Response) {
    const validatedResult = registerSchema.safeParse(req.body);

    if(!validatedResult.success){
        res.status(400).json({
            message: validatedResult.error.message
        });
        return;
    }
    const result = await authService.register(validatedResult.data.name,validatedResult.data.email,validatedResult.data.password);

    if(!result || "message" in result){
        res.status(404).json({
            message:"User registration failed"
        });
    }else{
        res.status(201).json({
            message:"User Registered Successfully",
            data:{
                id:result.id,
                name:result.name,
                email:result.email
            }
        })
    }
    
  }
}

export default new AuthController();