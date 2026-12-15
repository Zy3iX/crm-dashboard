import { z } from "zod";

export const RegisterSchema = z.object({
  username: z.string().trim().min(3).max(32),
  email: z.email("Invalid email address.").trim().toLowerCase(),
  password: z.string().min(8).max(128),
});

export const LoginSchema = z.object({
  email: z.email("Invalid email address.").trim().toLowerCase(),
  password: z.string().min(1).max(128),
});

export type LoginFormInput = z.input<typeof LoginSchema>;
export type LoginFormOutput = z.output<typeof LoginSchema>;
export type RegisterFormInput = z.input<typeof RegisterSchema>;
export type RegisterFormOutput = z.output<typeof RegisterSchema>;
