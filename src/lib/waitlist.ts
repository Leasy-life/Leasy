import { z } from "zod";
import { ALL_SCHOOLS } from "./schools";

export const ROLES = ["student", "landlord", "other"] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  student: "Student",
  landlord: "Landlord",
  other: "Other",
};

export const LOOKING_FOR_BY_ROLE: Record<Role, readonly string[]> = {
  student: ["Sublease", "New Roommate", "Next Year's Place"],
  landlord: [
    "Rent out a room",
    "Rent out a whole place",
    "Find tenants for next year",
  ],
  other: ["Find a place", "Rent out a place", "Just curious"],
};

const ALL_LOOKING_FOR = new Set(Object.values(LOOKING_FOR_BY_ROLE).flat());

export const waitlistSchema = z
  .object({
    role: z.enum(ROLES, {
      errorMap: () => ({ message: "Pick what describes you" }),
    }),
    firstName: z
      .string()
      .trim()
      .min(1, { message: "Tell us your first name" })
      .max(60, { message: "That name is a little too long" }),
    email: z
      .string()
      .trim()
      .max(255, { message: "That email is too long" })
      .email({ message: "Enter a valid email address" }),
    university: z.string().refine((v) => ALL_SCHOOLS.includes(v), {
      message: "Pick a school from the list",
    }),
    lookingFor: z.string().refine((v) => ALL_LOOKING_FOR.has(v), {
      message: "Pick what you're after",
    }),
  })
  .superRefine((v, ctx) => {
    if (v.role === "student" && !v.email.toLowerCase().endsWith(".edu")) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["email"],
        message: "Use your school email (must end in .edu)",
      });
    }
    if (!LOOKING_FOR_BY_ROLE[v.role].includes(v.lookingFor)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["lookingFor"],
        message: "Pick what you're after",
      });
    }
  });

export type WaitlistInput = z.infer<typeof waitlistSchema>;

export const CODE_TTL_MS = 10 * 60 * 1000;

// Signing up unlocks the app preview in this browser.
export const PREVIEW_UNLOCK_KEY = "leasy:preview-unlocked";

export function isPreviewUnlocked(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(PREVIEW_UNLOCK_KEY) === "1";
  } catch {
    return false;
  }
}

export function unlockPreview() {
  try {
    window.localStorage.setItem(PREVIEW_UNLOCK_KEY, "1");
  } catch {
    // Private mode or storage blocked: the preview stays locked.
  }
}
