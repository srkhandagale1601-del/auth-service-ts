import z from "zod";

export const registerSchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string().min(8)
});

export const forgotPasswordSchema = z.object({
    email: z.email()
});

export default { registerSchema, forgotPasswordSchema};