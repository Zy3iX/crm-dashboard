import z from "zod";

export const ClientSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required.")
    .max(15, "First name is too long"),
  secondName: z.string().trim().max(15, "Second name is too long").optional(),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required.")
    .max(15, "Last name is too long"),
  email: z.email("Invalid email address").trim().optional(),
  phone: z
    .string()
    .trim()
    .min(6, "Phone number should be at least 6 characters long.")
    .max(15, "Phone number shouldn't be more than 15 characters."),
  preferredLanguage: z.enum(["English", "Kazakh", "Russian", "Chinese"]),
  fromCountry: z.string().trim().default("Kazakhstan"),
  notes: z.string().trim().nullable().default(null),
  birthDate: z.iso
    .date({ error: "Invalid birthdate" })
    .refine((val) => new Date(`${val}T00:00:00Z`) <= new Date(), {
      error: "Birth date cannot be in the future",
    })
    .refine(
      (val) => new Date(`${val}T00:00:00Z`) >= new Date("1900-01-01T00:00:00Z"),
      {
        error: "Birth date is too far in the past",
      },
    )
    .transform((val) => new Date(`${val}T00:00:00Z`)),
  status: z
    .enum(["New", "Contacted", "Customer", "Lost", "Qualified"])
    .default("New"),
  source: z
    .enum(["Instagram", "Facebook", "Website", "Referral", "Other"])
    .default("Website"),
  activeManager: z.string().nullable().default(null),
});

export type ClientInput = z.infer<typeof ClientSchema>;
