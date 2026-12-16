import { z } from "zod";

export const RegisterSchema = z.object({
  username: z.string().trim().min(3).max(32),
  email: z.email("Invalid email address.").trim().toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Too long."),
});

export const LoginSchema = z.object({
  email: z.email("Invalid email address.").trim().toLowerCase(),
  password: z
    .string()
    .min(1, "Password must be at least 1 character.")
    .max(128, "Too long."),
});

export type LoginFormValues = z.infer<typeof LoginSchema>;
export type RegisterFormValues = z.infer<typeof RegisterSchema>;
