import {Request,Response,NextFunction} from  "express";
import asyncHandler from "../utils/asyncHandler";
import { AppError } from "../utils/errors/AppError";

export const authorize = (...roles :string[])=>
    asyncHandler(async(req:Request,res:Response,next:NextFunction)=>{
        if(!req.user){
            throw new AppError("UnAuthorized",401);
        }

        const user = req.user as { role?: string };

        if(!user.role || !roles.includes(user.role)){
            throw new AppError("Forbidden",403)
        }
});