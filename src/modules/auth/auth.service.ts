import prisma from "../../utils/prisma";
import bcrypt from "bcrypt";
import { generateToken, verifyRefreshToken } from "./jwt";
import { AppError } from "../../utils/errors/AppError";
import crypto from "crypto";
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
    
    async refresh(refreshToken: string) {
    verifyRefreshToken(refreshToken);

    // Hash refresh token
    const tokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    // Find in database
    const storedToken = await prisma.refreshToken.findUnique({
      where: {
        tokenHash,
      },
      include: {
        user: true,
      },
    });

    if (!storedToken) {
      throw new AppError("Invalid refresh token", 401);
    }

    if (storedToken.revokedAt) {
      throw new AppError("Refresh token revoked", 401);
    }

    if (storedToken.expiresAt < new Date()) {
      throw new AppError("Refresh token expired", 401);
    }

    // Generate new access token
    const accessToken = generateToken({
      userId: storedToken.user.id,
      email: storedToken.user.email,
      role: storedToken.user.role,
    });

    return {
      accessToken,
    };
    }

    async logout(refreshToken: string){
        verifyRefreshToken(refreshToken);

        const tokenHash = crypto
            .createHash("sha256")
            .update(refreshToken)
            .digest("hex");

        const storedToken = await prisma.refreshToken.findUnique({
            where:{
                tokenHash,
            },
        });

        if(!storedToken){
            throw new AppError("Invalid Refresh Token",401);
        }

        if(storedToken.revokedAt){
            throw new AppError("Already logout",401);
        }

        await prisma.refreshToken.update({
            where:{
                id:storedToken.id,
            },
            data:{
                revokedAt:new Date(Date.now())
            }
        });
        return {
            message: "Logged out successfully",
        };
    }
}
export default new AuthService();