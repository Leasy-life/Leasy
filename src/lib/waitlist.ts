import { z } from "zod";

export const UNIVERSITIES = ["UC Riverside", "Other"] as const;

export const LOOKING_FOR = ["Sublease", "New Roommate", "Next Year's Place"] as const;

export const waitlistSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, { message: "Tell us your first name" })
    .max(60, { message: "That name is a little too long" }),
  email: z
    .string()
    .trim()
    .max(255, { message: "That email is too long" })
    .email({ message: "Enter a valid email address" })
    .refine((v) => v.toLowerCase().endsWith(".edu"), {
      message: "Use your school email (must end in .edu)",
    }),
  university: z.enum(UNIVERSITIES, { errorMap: () => ({ message: "Pick your university" }) }),
  lookingFor: z.enum(LOOKING_FOR, { errorMap: () => ({ message: "Pick what you're after" }) }),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;

export const CODE_TTL_MS = 10 * 60 * 1000;

export type PendingCode = { code: string; expiresAt: number; email: string };

export function makeCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

const STORAGE_KEY = "leasy.waitlist.confirmed";

export function saveConfirmed(entry: WaitlistInput) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const list: WaitlistInput[] = raw ? JSON.parse(raw) : [];
    const next = [...list.filter((e) => e.email !== entry.email), entry];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
}
