import { loginSchema } from "./user.validation";
import userService from "./user.service";
import asyncHandler from "../../utils/asyncHandler";
import { AppError } from "../../utils/errors/AppError";
class UserController{
    login = asyncHandler(async (req,res)=>{
        const validatedInput = loginSchema.safeParse(req.body);
        if(!validatedInput.success){
            const message = validatedInput.error.issues.map(issue => issue.message).join(", ");
            throw new AppError(message, 400);
        }
        const result = await userService.login(validatedInput.data.email,validatedInput.data.password) as any;
    
        res.status(200).json({
            message:"Login User Details",
            data:{
                id:result.id,
                name:result.name,
                email:result.email
            }
        })
    });
}

export default new UserController();