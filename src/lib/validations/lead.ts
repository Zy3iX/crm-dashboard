import z from "zod";
import { ClientSchema } from "./client";

export const LeadSchema = ClientSchema.omit({
  notes: true,
  status: true,
  source: true,
  activeManager: true,
});

export type LeadInput = z.infer<typeof LeadSchema>;
