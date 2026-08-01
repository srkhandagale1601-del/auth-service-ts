import jwt,{JwtPayload} from "jsonwebtoken";
import { config } from "../../config/env";
interface TokenPayload extends JwtPayload {
    userId : string,
    email:string,
    role:string
}
interface RefreshPayload extends JwtPayload{
    userId:string,
}
const jwtSecret = config.JWT_SECRET as string;
export function generateToken(payload:TokenPayload){
    return jwt.sign(
    {
      ...payload,
      type: "access",
    },
    jwtSecret,
    {
      expiresIn: config.ACCESS_TOKEN_EXPIRY,
    }
  );

}

const jwtRefreshSecret = config.JWT_REFRESH_TOKEN as string;
export function generateRefreshToken(payload: RefreshPayload){
    return jwt.sign(
    {
      ...payload,
      type: "refresh",
    },
    jwtRefreshSecret,
    {
      expiresIn: config.REFRESH_TOKEN_EXPIRY,
    }
  );
}
export function verifyToken(token:string):TokenPayload{
    return jwt.verify(token,jwtSecret) as TokenPayload;
}

export function verifyRefreshToken(token: string):RefreshPayload{
    return jwt.verify(token,jwtRefreshSecret)as RefreshPayload;
}
