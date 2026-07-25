import { AppError } from '../utils/errors/AppError';
import { verifyToken } from '../modules/auth/jwt';
import asyncHandler from '../utils/asyncHandler';
import { Request, Response, NextFunction } from 'express';
import authService from '../modules/auth/auth.service';


export  const authMiddleware= asyncHandler((req: Request,res: Response,next: NextFunction) =>{
	const authHeader = req.headers.authorization;

	if (!authHeader) {
		throw new AppError("Authorization header missing",401);
	}
    const token = authHeader.split(" ")[1];

    if (!token) {
        throw new AppError("Token missing",401);
    }

    const decodedToken = verifyToken(token);
    
    req.user = decodedToken;
    next();
});
export const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    throw new AppError("Refresh token is required", 401);
  }

  const tokens = await authService.refresh(refreshToken);

  res.json(tokens);
});
