import { Types } from "mongoose";

export type UserType = {
  username: string;
  email: string;
  passwordHash: string;
  isMfaEnabled?: boolean;
  avatar?: string;
};

export type SessionType = {
  userId: Types.ObjectId;
  tokenHash: string;
  expiresAt: Date;
};
