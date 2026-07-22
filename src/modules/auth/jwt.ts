import jwt,{JwtPayload} from "jsonwebtoken";
import { config } from "../../config/env";

interface TokenPayload extends JwtPayload {
    userId : string,
    email:string,
    role:string
}
const jwtSecret = config.JWT_SECRET as string;
console.log("JWT_SECRET:", config.JWT_SECRET);
export function generateToken(payload:TokenPayload){
    return jwt.sign(payload, jwtSecret, {
        expiresIn: config.ACCESS_TOKEN_EXPIRY,
    });
}
export function verifyToken(token:string):TokenPayload{
    return jwt.verify(token,jwtSecret) as TokenPayload;
}