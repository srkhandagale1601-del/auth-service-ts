import { AppError } from "../../utils/errors/AppError";
import prisma from "../../utils/prisma";
import bcrypt from "bcrypt";
import crypto from "crypto"
import { generateRefreshToken, generateToken,verifyRefreshToken } from "../auth/jwt";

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
            const refreshToken = generateRefreshToken({
                userId:user.id
            });
            const tokenHash = crypto.createHash("sha256")
                                .update(refreshToken)
                                .digest("hex");
            await prisma.refreshToken.create({
                data:{
                    userId:user.id,
                    tokenHash,
                    createdAt: new Date(Date.now()),
                    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                }
            });
            return {
                token,
                refreshToken,
                user:{
                    id:user.id,
                    name:user.name,
                    email:user.email,
                    isVerified:user.isVerified,
                    role:user.role
                }
            };
        }
    }
}
export default new UserService();