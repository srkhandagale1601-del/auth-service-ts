import z from "zod";

export const registerSchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string().min(8)
});

export const forgotPasswordSchema = z.object({
    email: z.email()
});

export const verifyEmailSchema = z.object({
    token: z.string().min(1, "Verification token is required"),
});
export default { registerSchema, forgotPasswordSchema,verifyEmailSchema};