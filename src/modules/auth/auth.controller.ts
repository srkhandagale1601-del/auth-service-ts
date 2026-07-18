import authService from "./auth.service";
import registerSchema from "./auth.validation";
import {AppError} from "../../utils/errors/AppError"
import asyncHandler from "../../utils/asyncHandler";
class AuthController {
  register = asyncHandler(async(req,res)=>{
    const validatedResult = registerSchema.safeParse(req.body);

    if(!validatedResult.success){
        const message = validatedResult.error.issues.map(issue => issue.message).join(", ");
        throw new AppError(message, 400);
    }
    const result = await authService.register(validatedResult.data.name,validatedResult.data.email,validatedResult.data.password);

    if(!result || "message" in result){
        throw new AppError("User registration failed",500);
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
    
  });
}

export default new AuthController();