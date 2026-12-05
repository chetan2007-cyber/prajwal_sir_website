import { z } from "zod";

export const sessionRequestSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please share your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
  preferredLanguage: z
    .string()
    .trim()
    .min(2, "Please choose or type a preferred language.")
    .max(60),
  preferredWindow: z
    .string()
    .trim()
    .min(2, "Please indicate a preferred time window.")
    .max(80),
  briefTopic: z
    .string()
    .trim()
    .min(10, "Please share a short note (at least 10 characters).")
    .max(
      600,
      "Please keep your initial note brief (under 600 characters) and avoid sensitive medical records."
    ),
  isAdultConfirmed: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm that you are 18 years of age or older.",
    }),
  }),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message:
        "Please acknowledge the Privacy Policy & DPDP consent before submitting.",
    }),
  }),
  nonEmergencyAcknowledged: z.literal(true, {
    errorMap: () => ({
      message:
        "Please acknowledge that this is a non-emergency online service.",
    }),
  }),
});

export type SessionRequestInput = z.infer<typeof sessionRequestSchema>;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  subject: z.string().trim().min(3, "Please add a brief subject.").max(120),
  message: z
    .string()
    .trim()
    .min(10, "Please write a short message (at least 10 characters).")
    .max(1000, "Please keep messages under 1000 characters."),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Please consent to receiving a reply via email.",
    }),
  }),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const signupSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  password: z
    .string()
    .min(8, "Use at least 8 characters for your password.")
    .max(128),
  isAdultConfirmed: z.literal(true, {
    errorMap: () => ({
      message: "Accounts are available for adults aged 18 and above.",
    }),
  }),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Please accept the Privacy Policy and Terms to continue.",
    }),
  }),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Use at least 8 characters for your new password.")
      .max(128),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const profileUpdateSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100),
  preferredLanguage: z.string().trim().max(60).optional().default(""),
});

export const sessionStatusUpdateSchema = z.object({
  status: z.enum(["pending", "reviewed", "scheduled", "archived"]),
  practitionerNote: z.string().trim().max(1000).optional().default(""),
});
