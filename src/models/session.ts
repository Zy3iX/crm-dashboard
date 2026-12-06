import mongoose, { Model, Schema } from "mongoose";
import { SessionType } from "@/types/auth";

const SessionSchema = new mongoose.Schema<SessionType>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true, expires: 0 },
  },
  { timestamps: true },
);

export const Session: Model<SessionType> =
  mongoose.models.Session ||
  mongoose.model<SessionType>("Session", SessionSchema);
