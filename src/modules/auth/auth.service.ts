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
        
        const rawToken = crypto.randomBytes(32).toString("hex");

        const tokenHash = crypto
            .createHash("sha256")
            .update(rawToken)
            .digest("hex");

        await prisma.emailVerificationToken.create({
            data: {
                tokenHash,
                userId: result.id,
                expiresAt: new Date(Date.now() + 15 * 60 * 1000),
            },
        });
        
        return {
            message: "User registered successfully.",
            result,
            verificationToken: rawToken,
        };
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

    async forgotPassword(email: string) {
    const existing = await prisma.user.findUnique({
        where: { email },
    });

    console.log("Searching:", email);
    console.log("Found:", existing);

    if (!existing) {
        return {
            message:
                "If an account with that email exists, a password reset link has been sent.",
        };
    }

    await prisma.passwordResetToken.deleteMany({
        where: {
            userId: existing.id,
        },
    });

    console.log("Old tokens deleted");

    const rawToken = crypto.randomBytes(32).toString("hex");

    const tokenHash = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");

    const createdToken = await prisma.passwordResetToken.create({
        data: {
            tokenHash,
            userId: existing.id,
            expiresAt: new Date(Date.now() + 15 * 60 * 1000),
        },
    });

    console.log("Created token:", createdToken);

    return {
        message:
            "If an account with that email exists, a password reset link has been sent.",
        resetToken: rawToken,
        };
    }

    async resetPassword(token:string,password:string){
        const tokenHash  = crypto.createHash("sha256").update(token).digest("hex");

        const resetToken = await prisma.passwordResetToken.findUnique({
            where:{
                tokenHash
            },
        });

        if(!resetToken){
            throw new AppError("Invalid Token",400);
        }
        if(resetToken.expiresAt < new Date()){
            throw new AppError("Token expired",400);
        }

        const passwordHash = await bcrypt.hash(password, 10);

        await prisma.user.update({
            where:{
                id:resetToken.userId
            },
            data:{
                passwordHash
            }
        });

        await prisma.passwordResetToken.delete({
            where: {
                id: resetToken.id,
            },
        });

        return {
            message: "Password reset successful",
        };
    }

    async verifyEmail(token:string){
        const tokenHash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");
        
        const verificationToken = await prisma.emailVerificationToken.findUnique({
            where: {
                tokenHash,
            },
        });

        if (!verificationToken) {
            throw new AppError("Invalid verification token", 400);
        }

        if(verificationToken.usedAt){
            throw new AppError("Token already used.",400);
        }

        if(verificationToken.expiresAt < new Date()){
            throw new AppError("Verification token has expired", 400);
        }

        await prisma.user.update({
            where: {
                id: verificationToken.userId,
            },
            data: {
                isVerified: true,
            },
        });


        await prisma.emailVerificationToken.update({
            where: {
                id: verificationToken.id,
            },
            data: {
                usedAt: new Date(),
            },
        });

        return {
            message: "Email verified successfully.",
        };
    }
}
export default new AuthService();