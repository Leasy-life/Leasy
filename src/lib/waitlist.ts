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
  student: [
    "Find a single room",
    "Find an apartment (with group or solo)",
    "Find a house (with group or solo)",
    "Sublease for summer",
    "Lease takeover for remainder of term",
    "Find a roommate",
  ],
  landlord: [
    "Find a tenant for a room",
    "Find a tenant for a sublease",
    "Find tenants for a house (2-5 units)",
    "Find tenants for an apartment (1-4 units)",
  ],
  other: ["Find housing", "Find a sublease", "Find a tenant"],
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
    schools: z
      .array(z.string())
      .min(1, { message: "Pick a school from the list" })
      .max(10, { message: "Pick up to 10 schools" })
      .refine((list) => list.every((s) => ALL_SCHOOLS.includes(s)), {
        message: "Pick schools from the list",
      }),
    lookingFor: z.string().refine((v) => ALL_LOOKING_FOR.has(v), {
      message: "Pick what you're after",
    }),
    // Cloudflare Turnstile token proving a real browser sent this signup.
    turnstileToken: z.string().max(4096).optional(),
  })
  .superRefine((v, ctx) => {
    // Students can use any email for now: many school inboxes block codes from
    // our new sending domain. The emailed code still proves the inbox is real.
    if (v.role === "student" && v.schools.length > 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["schools"],
        message: "Pick just your school",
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

// Landlords and others can pick several schools; they are saved in the one
// `university` column, separated by "; ".
export const SCHOOL_SEPARATOR = "; ";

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
