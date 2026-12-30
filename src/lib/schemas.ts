import { z } from "zod";

const text = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} must be under ${max} characters`);
const optionalText = (max: number) =>
  z.string().trim().max(max, `Must be under ${max} characters`).transform((v) => (v === "" ? null : v)).nullable();
const email = z.string().trim().toLowerCase().email("Enter a valid email address").max(255);
const optionalEmail = z
  .string().trim().toLowerCase().max(255)
  .refine((v) => v === "" || z.email().safeParse(v).success, "Enter a valid email address")
  .transform((v) => (v === "" ? null : v));
const consent = z.literal("on", { error: "Please tick the box to continue" }).transform(() => true);

export const enquirySchema = z.object({
  name: text(100, "Name"),
  organisation: text(150, "Organisation"),
  email,
  phone: optionalText(30),
  service: text(100, "Service"),
  proposed_date: z.string().trim().refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Choose a valid date").transform((v) => (v === "" ? null : v)),
  location: optionalText(150),
  budget: optionalText(100),
  message: text(2000, "Message"),
  consent,
});

export const reportSchema = z.object({
  platform: text(50, "Platform"),
  account: text(300, "Account name or link"),
  description: text(2000, "Description"),
  reporter_name: optionalText(100),
  reporter_contact: optionalText(255),
  consent,
});

export const questionSchema = z.object({
  topic: text(100, "Topic"),
  question: text(1500, "Question"),
  email: optionalEmail,
  consent,
});

export const contactSchema = z.object({
  name: text(100, "Name"),
  email,
  subject: text(150, "Subject"),
  message: text(2000, "Message"),
  consent,
});

export const subscriberSchema = z.object({ email, consent });

export const EVIDENCE_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
export const EVIDENCE_MAX_BYTES = 5 * 1024 * 1024;
