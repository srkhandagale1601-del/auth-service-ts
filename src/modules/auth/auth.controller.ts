import authService from "./auth.service";
import { registerSchema, forgotPasswordSchema } from "./auth.validation";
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

  refresh = asyncHandler(async (req,res) => {

    if (!req.body) {
        throw new AppError("Request body is missing", 400);
    }

    const { refreshToken } = req.body;

    if (!refreshToken) {
        throw new AppError("Refresh token is required", 401);
    }

    const result = await authService.refresh(refreshToken);

    res.status(200).json(result);
  });

  logout = asyncHandler(async(req,res)=>{
    if(!req.body){
        throw new AppError("Request is missing",400);
    }
    const {refreshToken} = req.body;
    
    if(!refreshToken){
        throw new AppError("Refresh token is required",401);
    }

    const result = await authService.logout(refreshToken);

    res.status(200).json(result)
  });
  
  forgotPassword = asyncHandler(async (req, res) => {
    const validatedResult = forgotPasswordSchema.safeParse(req.body);

    if (!validatedResult.success) {
        const message = validatedResult.error.issues
            .map(issue => issue.message)
            .join(", ");

        throw new AppError(message, 400);
    }

    const result = await authService.forgotPassword(
        validatedResult.data.email
    );

    res.status(200).json(result);
  });

  resetPassword = asyncHandler(async(req,res)=>{
    const {token,password} = req.body;
    const result = await authService.resetPassword(token,password);

    res.status(200).json(result);
  });
}

export default new AuthController();