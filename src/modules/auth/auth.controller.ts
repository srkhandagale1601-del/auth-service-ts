import authService from "./auth.service";
import { registerSchema, forgotPasswordSchema, verifyEmailSchema } from "./auth.validation";
import {AppError} from "../../utils/errors/AppError"
import asyncHandler from "../../utils/asyncHandler";

class AuthController {
    register = asyncHandler(async (req, res) => {
    const validatedResult = registerSchema.safeParse(req.body);

    if (!validatedResult.success) {
        const message = validatedResult.error.issues
            .map(issue => issue.message)
            .join(", ");

        throw new AppError(message, 400);
    }

    const result = await authService.register(
        validatedResult.data.name,
        validatedResult.data.email,
        validatedResult.data.password
    );

    const user = result.result;
    if (!user) {
        throw new AppError("Registration failed", 500);
    }

    res.status(201).json({
        message: result.message,
        data: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            isVerified: user.isVerified,

            // Remove this after email integration
            verificationToken: result.verificationToken,
        },
    });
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

  verifyEmail = asyncHandler(async(req,res)=>{
    const validatedResult = verifyEmailSchema.safeParse(req.body);

    if(!validatedResult.success){
        const message = validatedResult.error.issues
            .map(issue => issue.message)
            .join(" ,");
        
        throw new AppError(message,400);
    }

    const result = await authService.verifyEmail(validatedResult.data.token);

    res.status(200).json(result);
  });
}

export default new AuthController();