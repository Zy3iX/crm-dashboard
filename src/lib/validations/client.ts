import z from "zod";
import { parsePhoneNumberFromString } from "libphonenumber-js";

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const ClientSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required.")
    .max(50, "First name is too long."),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required.")
    .max(50, "Last name is too long"),
  email: z
    .preprocess(
      (val) => (val === "" || val === undefined ? null : val),
      z
        .string()
        .trim()
        .toLowerCase()
        .pipe(z.email("Invalid email address"))
        .nullable()
        .optional(),
    )
    .default(null),
  phone: z
    .string()
    .trim()
    .transform((val, ctx) => {
      const parsed = parsePhoneNumberFromString(val);
      if (!parsed || !parsed.isValid()) {
        ctx.addIssue({
          code: "custom",
          message: "Enter a valid international phone number starting with +",
        });
        return z.NEVER;
      }
      return parsed.number;
    }),
  preferredLanguage: z
    .enum(["English", "Kazakh", "Russian", "Chinese"])
    .default("English"),
  fromCountry: z
    .string()
    .trim()
    .min(1, "Country origin should be at least 1 character.")
    .max(100, "Country origin is too long.")
    .default("Kazakhstan"),
  notes: z
    .string()
    .trim()
    .min(1, "Notes should be at least 1 character.")
    .max(2000, "Notes are too long.")
    .nullable()
    .default(null),
  birthDate: z.iso
    .date({ error: "Invalid birthdate" })
    .transform((str) => new Date(str))
    .refine(
      (date) =>
        date.getTime() < new Date().getTime() &&
        new Date(date) > new Date("1940-01-01"),
      {
        error: "Invalid date. It must be between 1940-01-01 and today.",
      },
    ),
  status: z
    .enum(
      ["New", "Contacted", "Customer", "Lost", "Qualified"],
      "Invalid status.",
    )
    .default("New"),
  source: z
    .enum(
      ["Instagram", "Facebook", "Website", "Referral", "Other"],
      "Invalid source.",
    )
    .default("Website"),
  activeManager: z
    .preprocess(
      (val) => (val === "" || val === undefined ? null : val),
      z.string().regex(objectIdRegex, "Invalid manager ID.").nullable(),
    )
    .default(null),
});

export type ClientInput = z.infer<typeof ClientSchema>;

export const ManagerUpdateClientSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(1, "First name is required.")
      .max(50, "First name is too long."),
    lastName: z
      .string()
      .trim()
      .min(1, "Last name is required.")
      .max(50, "Last name is too long"),
    email: z.preprocess(
      (val) => (val === "" ? null : val),
      z
        .string()
        .trim()
        .toLowerCase()
        .pipe(z.email("Invalid email address"))
        .nullable(),
    ),
    preferredLanguage: z.enum(["English", "Kazakh", "Russian", "Chinese"]),
    fromCountry: z
      .string()
      .trim()
      .min(1, "Country origin should be at least 1 character.")
      .max(100, "Country origin is too long."),
    notes: z
      .string()
      .trim()
      .min(1, "Notes should be at least 1 character.")
      .max(2000, "Notes are too long.")
      .nullable(),
    birthDate: z.iso
      .date({ error: "Invalid birthdate" })
      .transform((str) => new Date(str))
      .refine(
        (date) =>
          date.getTime() < new Date().getTime() &&
          new Date(date) > new Date("1940-01-01"),
        {
          error: "Invalid date. It must be between 1940-01-01 and today.",
        },
      ),
    status: z.enum(
      ["New", "Contacted", "Customer", "Lost", "Qualified"],
      "Invalid status.",
    ),
    source: z.enum(
      ["Instagram", "Facebook", "Website", "Referral", "Other"],
      "Invalid source.",
    ),
  })
  .partial()
  .refine((val) => Object.keys(val).length > 0, {
    message: "At least one field should be changed.",
  });

export const AdminUpdateClientSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(1, "First name is required.")
      .max(50, "First name is too long."),
    lastName: z
      .string()
      .trim()
      .min(1, "Last name is required.")
      .max(50, "Last name is too long"),
    email: z.preprocess(
      (val) => (val === "" || val === undefined ? null : val),
      z
        .string()
        .trim()
        .toLowerCase()
        .pipe(z.email("Invalid email address"))
        .nullable()
        .optional(),
    ),
    phone: z
      .string()
      .trim()
      .transform((val, ctx) => {
        const parsed = parsePhoneNumberFromString(val);
        if (!parsed || !parsed.isValid()) {
          ctx.addIssue({
            code: "custom",
            message: "Enter a valid international phone number starting with +",
          });
          return z.NEVER;
        }
        return parsed.number;
      }),
    preferredLanguage: z.enum(["English", "Kazakh", "Russian", "Chinese"]),
    fromCountry: z
      .string()
      .trim()
      .min(1, "Country origin should be at least 1 character.")
      .max(100, "Country origin is too long."),
    notes: z
      .string()
      .trim()
      .min(1, "Notes should be at least 1 character.")
      .max(2000, "Notes are too long.")
      .nullable(),
    birthDate: z.iso
      .date({ error: "Invalid birthdate" })
      .transform((str) => new Date(str))
      .refine(
        (date) =>
          date.getTime() < new Date().getTime() &&
          new Date(date) > new Date("1940-01-01"),
        {
          error: "Invalid date. It must be between 1940-01-01 and today.",
        },
      ),
    status: z.enum(
      ["New", "Contacted", "Customer", "Lost", "Qualified"],
      "Invalid status.",
    ),
    source: z.enum(
      ["Instagram", "Facebook", "Website", "Referral", "Other"],
      "Invalid source.",
    ),
    activeManager: z.preprocess(
      (val) => (val === "" ? null : val),
      z.string().regex(objectIdRegex, "Invalid manager ID.").nullable(),
    ),
  })
  .partial()
  .refine((val) => Object.keys(val).length > 0, {
    message: "At least one field should be changed.",
  });

// export type StandardPartialClientInput = z.infer<
//   typeof StandardUpdateClientSchema
// >;

export type AdminPartialClientInput = z.infer<typeof AdminUpdateClientSchema>;
