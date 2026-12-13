import { Model, Schema, models, model } from "mongoose";
import { ClientType } from "@/types/client";

const clientSchema = new Schema<ClientType>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: false, default: null },
    phone: { type: String, required: true },
    preferredLanguage: {
      enum: ["English", "Kazakh", "Russian", "Chinese"],
      type: String,
      required: true,
      default: "English",
    },
    fromCountry: { type: String, required: true, default: "Kazakhstan" },
    notes: { type: String, required: true, default: "No notes" },
    birthDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["New", "Contacted", "Customer", "Lost", "Qualified"],
      required: true,
      default: "New",
    },
    source: {
      type: String,
      enum: ["Instagram", "Facebook", "Website", "Referral", "Other"],
      required: true,
      default: "Website",
    },
    activeManager: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true },
);

export const Client: Model<ClientType> =
  models.Client || model("Client", clientSchema);
