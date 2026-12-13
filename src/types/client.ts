import type { Types } from "mongoose";

export type ClientType = {
  firstName: string;
  lastName: string;
  email?: string | null;
  phone: string;
  preferredLanguage: "English" | "Kazakh" | "Russian" | "Chinese";
  fromCountry: string;
  notes: string | null;
  birthDate: Date;
  status: "New" | "Contacted" | "Customer" | "Lost" | "Qualified";
  source: "Instagram" | "Facebook" | "Website" | "Referral" | "Other";
  activeManager: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
};
