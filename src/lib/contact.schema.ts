import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name (at least 2 characters).")
    .max(80, "Keep your name under 80 characters."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(120, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Add a brief subject line (at least 3 characters).")
    .max(120, "Keep the subject under 120 characters."),
  topic: z.enum([
    "Internship Opportunity",
    "Research Collaboration",
    "Project Inquiry",
    "General Message",
  ]),
  message: z
    .string()
    .trim()
    .min(15, "Include a short note (at least 15 characters).")
    .max(2000, "Keep your message under 2,000 characters."),
});

export type ContactFormData = z.infer<typeof contactSchema>;
