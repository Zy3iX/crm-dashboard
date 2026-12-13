import { Types } from "mongoose";
import type { Role } from "@/lib/constants/auth";

export type UserType = {
  username: string;
  email: string;
  passwordHash: string;
  isMfaEnabled?: boolean;
  avatar?: string;
  role: Role;
};

export type SessionType = {
  userId: Types.ObjectId;
  tokenHash: string;
  expiresAt: Date;
};
