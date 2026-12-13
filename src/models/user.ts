import { Model, Schema, model, models } from "mongoose";
import { UserType } from "@/types/auth";

const UserSchema = new Schema(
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
    role: {
      type: String,
      enum: {
        values: ["manager", "admin"],
        message: "Not valid.",
      },
      required: true,
      default: "manager"
    },
  },
  { timestamps: true },
);

export const User: Model<UserType> =
  models.User || model<UserType>("User", UserSchema);
