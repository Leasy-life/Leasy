import { z } from "zod";

export const contactSchema = z.object({
  email: z
    .string()
    .trim()
    .max(255, { message: "That email is too long" })
    .email({ message: "Enter a valid email so we can reply" }),
  subject: z
    .string()
    .trim()
    .min(1, { message: "Add a subject" })
    .max(150, { message: "Keep the subject under 150 characters" }),
  message: z
    .string()
    .trim()
    .min(1, { message: "Write a message" })
    .max(5000, { message: "Keep the message under 5,000 characters" }),
  turnstileToken: z.string().max(4096).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
