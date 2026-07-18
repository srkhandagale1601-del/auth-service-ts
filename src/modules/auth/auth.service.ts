import prisma from "../../utils/prisma";
import bcrypt from "bcrypt";
class AuthService{
    async register(
        name:string,
        email:string,
        password:string
    ){
        const existing = await prisma.user.findUnique({
            where: { email }
        });
        if(existing){
            return { 
                message: "Email already exists"
            }
        }

        const passwordHash  = await bcrypt.hash(password,10);
        const result = await prisma.user.create({
            data:{
                name,
                email,
                passwordHash
            }
        });
        return result;
    }
}
export default new AuthService();