import { loginSchema } from "./user.validation";
import userService from "./user.service";
import asyncHandler from "../../utils/asyncHandler";
import { AppError } from "../../utils/errors/AppError";
import { Request, Response } from "express";
import prisma from "../../utils/prisma";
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
            data:result,
        })
    });

    me = asyncHandler(async (req: Request, res: Response) => {
        const user = await prisma.user.findUnique({
            where:{
                id: (req.user as any).userId
            },
            select:{
                id: true,
                name:true,
                email:true,
                role:true
            }
        });
        res.status(200).json({
            message: "Current user",
            data: user
        });
    });

    deleteUser = asyncHandler(async(req:Request,res:Response)=>{
        const user = await prisma.user.findUnique({
            where:{
                id: (req.user as any).userId
            }
        });

        if(!user){
            throw new AppError("User doesnt Exists.",204);
        }
        
        await prisma.user.delete({
            where:{
                id:user.id                
            }
        });

        res.status(200).json({message:"User deleted SuccessFully"});

     });
     dashboard = asyncHandler(async(req:Request,res:Response)=>{
        const user = await prisma.user.findUnique({
            where:{
                id: (req.user as any).userId
            }
        });

        if(!user){
            throw new AppError("User doesnt exists",203);
        }

        res.status(200).json({message:"Welcome Admin"});
     });
}

export default new UserController();