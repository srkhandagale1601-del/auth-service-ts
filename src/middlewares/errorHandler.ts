import { Request,Response,NextFunction,ErrorRequestHandler} from "express";
import { AppError } from "../utils/errors/AppError";
import { ZodError } from "zod";
const erroHandler = (
    err:Error,
    req:Request,
    res:Response,
    next:NextFunction
) =>{
    if(err instanceof ZodError){
        return res.status(400).json({
            success:false,
            message:"Validation Error",
            errors:err.issues
        })
    }
    if(err instanceof AppError){
        return res.status(err.statusCode).json({
            success:false,
            message:err.message
        });
    }
    console.log(err);

    return res.status(500).json({
        success:false,
        message:"Internal Serverr Error",
    });
}

export default erroHandler;