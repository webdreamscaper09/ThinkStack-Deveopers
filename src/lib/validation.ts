import { z } from "zod";

const text = (min: number, max: number, label: string) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(min, `${label} is required.`)
    .max(max, `${label} must be at most ${max} characters.`);

const optionalText = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be at most ${max} characters.`)
    .optional()
    .transform((v) => (v ? v : undefined));

const email = z
  .string({ error: "Email is required." })
  .trim()
  .toLowerCase()
  .max(254, "Email is too long.")
  .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address.");

const phone = z
  .string()
  .trim()
  .max(40, "Phone must be at most 40 characters.")
  .regex(/^[0-9+()\-.\s]*$/, "Phone may only contain digits and + ( ) - .")
  .optional()
  .transform((v) => (v ? v : undefined));

/** Hidden honeypot field: humans leave it empty, bots tend to fill it. */
const honeypot = z.string().max(200).optional();

// ----------------------------- public -----------------------------

export const contactSchema = z.object({
  fullName: text(1, 120, "Full name"),
  email,
  phone,
  subject: text(3, 200, "Subject"),
  message: text(10, 5000, "Message"),
  website: honeypot,
});

export const inquirySchema = z.object({
  service: text(1, 120, "Service"),
  budget: text(1, 80, "Budget"),
  timeline: text(1, 80, "Timeline"),
  projectTitle: text(1, 200, "Project title"),
  description: text(15, 5000, "Project description"),
  selectedFeatures: z
    .array(z.string().trim().min(1).max(120))
    .min(1, "Select or list at least one feature.")
    .max(40, "Too many features."),
  fullName: text(1, 120, "Full name"),
  email,
  company: optionalText(160, "Company"),
  phone,
  website: honeypot,
});

// ------------------------------ admin ------------------------------

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required.").max(200),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required.").max(200),
  newPassword: z
    .string()
    .min(12, "Use at least 12 characters.")
    .max(200)
    .regex(/[a-z]/, "Include a lower-case letter.")
    .regex(/[A-Z]/, "Include an upper-case letter.")
    .regex(/[0-9]/, "Include a number."),
});

export const CONTACT_STATUSES = ["new", "read", "replied", "archived"] as const;
export const INQUIRY_STATUSES = [
  "new",
  "reviewing",
  "contacted",
  "in_progress",
  "completed",
  "rejected",
] as const;
export const FOLLOW_UP_STATUSES = ["pending", "completed", "cancelled"] as const;

export const contactUpdateSchema = z.object({
  status: z.enum(CONTACT_STATUSES),
});

export const inquiryUpdateSchema = z
  .object({
    status: z.enum(INQUIRY_STATUSES).optional(),
    adminNotes: z.string().max(10000, "Notes are too long.").optional(),
  })
  .refine((v) => v.status !== undefined || v.adminNotes !== undefined, {
    message: "Nothing to update.",
  });

export const followUpCreateSchema = z.object({
  followUpDate: z.iso.datetime({ offset: true, error: "Enter a valid date and time." }),
  notes: z.string().trim().max(2000, "Notes are too long.").optional(),
});

export const followUpUpdateSchema = z
  .object({
    status: z.enum(FOLLOW_UP_STATUSES).optional(),
    followUpDate: z.iso.datetime({ offset: true, error: "Enter a valid date and time." }).optional(),
    notes: z.string().trim().max(2000, "Notes are too long.").optional(),
  })
  .refine((v) => Object.values(v).some((x) => x !== undefined), { message: "Nothing to update." });

export type ContactInput = z.infer<typeof contactSchema>;
export type InquiryInput = z.infer<typeof inquirySchema>;
