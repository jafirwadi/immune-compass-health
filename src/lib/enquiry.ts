import { z } from "zod";

/**
 * Validation for the three marketing forms. None of them may ask for health information,
 * so every free-text field is short and labelled as non-clinical in the UI.
 */

export const enquiryReasons = [
  { value: "existing-sjogrens", label: "I have an existing Sjögren’s diagnosis" },
  { value: "possible-diagnosis", label: "I’m exploring a possible diagnosis" },
  { value: "allergies-asthma", label: "Allergies or asthma" },
  { value: "complex-immune", label: "Complex immune symptoms" },
  { value: "ongoing-care", label: "Ongoing care" },
  { value: "immunotherapy", label: "Immunotherapy" },
  { value: "clinician-referral", label: "I’m a clinician making a referral" },
  { value: "other", label: "Something else" },
] as const;

export type EnquiryReason = (typeof enquiryReasons)[number]["value"];
const reasonValues = enquiryReasons.map((r) => r.value) as [EnquiryReason, ...EnquiryReason[]];

const name = (label: string) =>
  z.string().trim().min(1, `Enter your ${label}`).max(80, `Keep your ${label} under 80 characters`);
const email = z
  .string()
  .trim()
  .min(1, "Enter your email address")
  .max(255, "Email must be under 255 characters")
  .email("Enter a valid email address");
const phone = z
  .string()
  .trim()
  .max(30, "Phone number looks too long")
  .regex(/^[0-9+()\-.\s]*$/, "Use digits, spaces and + ( ) - only");
const shortNote = z.string().trim().max(300, "Keep your note under 300 characters");

export const reasonStepSchema = z.object({
  reason: z.enum(reasonValues, { message: "Choose the option that fits best" }),
});

export const detailsStepSchema = z.object({
  firstName: name("first name"),
  lastName: name("last name"),
  email,
  phone,
  region: z
    .string()
    .trim()
    .min(1, "Enter your state or region")
    .max(80, "Keep this under 80 characters"),
});

export const contactStepSchema = z.object({
  contactMethod: z.enum(["email", "phone"], { message: "Choose how you’d like to be contacted" }),
  note: shortNote,
});

/** The whole request-care enquiry. A phone number is only required when phone is the preferred contact method. */
export const requestCareSchema = reasonStepSchema
  .extend(detailsStepSchema.shape)
  .extend(contactStepSchema.shape)
  .superRefine((value, ctx) => {
    if (value.contactMethod === "phone" && value.phone.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Add a phone number, or choose email as your contact method",
      });
    }
  });

export type RequestCareValues = z.input<typeof requestCareSchema>;

export const contactReasons = [
  "General question",
  "Care options",
  "Resources and workbook",
  "Media or speaking",
  "Something else",
] as const;

export const contactSchema = z.object({
  name: name("name"),
  email,
  reason: z.enum(contactReasons, { message: "Choose a reason" }),
  note: shortNote.min(1, "Add a short note"),
  consent: z.literal(true, { message: "Please confirm before continuing" }),
});

export const workbookSchema = z.object({
  name: name("name"),
  email,
  consent: z.literal(true, { message: "Please confirm before continuing" }),
});

/** First error message per field, for showing beside inputs. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}
