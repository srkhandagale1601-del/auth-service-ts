import { AppError } from "../../utils/errors/AppError";
import prisma from "../../utils/prisma";
import bcrypt from "bcrypt";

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
            return user;
        }
    }
}
export default new UserService();