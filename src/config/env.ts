import dotenv from "dotenv";
dotenv.config();

export const config = {
    PORT: Number(process.env.PORT) || 3000,
    DATABASE_URL: process.env.DATABASE_URL,
    JWT_SECRET: process.env.JWT_SECRET!,
    ACCESS_TOKEN_EXPIRY: (process.env.JWT_ACCESS_TOKEN_EXPIRY ?? "1hr") as String,
    JWT_REFRESH_TOKEN: process.env.JWT_REFRESH_TOKEN!,
    REFRESH_TOKEN_EXPIRY: (process.env.JWT_REFRESH_TOKEN_EXPIRY ?? "7d") as String
};