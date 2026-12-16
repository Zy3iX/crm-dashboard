import { Types } from "mongoose";
import type { Role } from "@/lib/permissions";

export type UserType = {
  username: string;
  email: string;
  passwordHash: string;
  isMfaEnabled?: boolean;
  avatar?: string;
  role: Role;
};

export type UserSession = Pick<
  UserType,
  "username" | "email" | "avatar" | "role"
>;

export type SessionType = {
  userId: Types.ObjectId;
  tokenHash: string;
  expiresAt: Date;
};
