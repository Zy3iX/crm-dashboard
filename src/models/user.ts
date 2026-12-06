import mongoose, { Model } from "mongoose";
import { UserType } from "@/types/auth";

const UserSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      select: true,
    },
    passwordHash: { type: String, required: true, select: false },
    isMfaEnabled: { type: Boolean, required: false, default: false },
    avatar: { type: String, required: false, default: null },
  },
  { timestamps: true },
);

export const User: Model<UserType> =
  mongoose.models.User || mongoose.model<UserType>("User", UserSchema);
