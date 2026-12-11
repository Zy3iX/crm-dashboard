import { z } from "zod";

export const RegisterSchema = z.object({
  username: z.string().min(3).max(32).trim(),
  email: z.string().toLowerCase().trim(),
  password: z.string().min(8).max(128),
});

export const LoginSchema = z.object({
  username: z.string().min(3).max(32).trim(),
  email: z.string().toLowerCase().trim(),
  password: z.string().min(1).max(128),
});
