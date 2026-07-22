import { AppError } from "../../utils/errors/AppError";
import prisma from "../../utils/prisma";
import bcrypt from "bcrypt";
import { generateToken } from "../auth/jwt";

class UserService{
    async login(
        email:string,
        password:string
    ){
        const user = await prisma.user.findUnique({
            where: {
                email
            }});

        if(!user){
            throw new AppError("User doesnt exists",401);
        }else{
            const isMatch = await bcrypt.compare(password,user.passwordHash);
            if(!isMatch){
                throw new AppError("Invalid Password",401);
            }
            const payload = {
                userId: user.id,
                email: user.email,
                role: user.role
            };
            const token = generateToken(payload);
            return {
                token,
                user:{
                    id:user.id,
                    name:user.name,
                    email:user.email,
                    role:user.role
                }
            };
        }
    }
}
export default new UserService();