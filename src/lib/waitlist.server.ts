// Server-only waitlist logic: stores signups in Supabase and emails a 6-digit
// verification code through Resend. Never import this from browser code; use
// the server functions in waitlist.functions.ts instead.
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { CODE_TTL_MS, SCHOOL_SEPARATOR, type WaitlistInput } from "./waitlist";

const RESEND_COOLDOWN_MS = 60 * 1000;
const MAX_ATTEMPTS = 5;

export type RequestCodeResult =
  | { ok: true; alreadyConfirmed: boolean; expiresAt: number }
  | { ok: false; error: string };

export type VerifyCodeResult = { ok: true } | { ok: false; error: string };

type WaitlistRow = {
  email: string;
  code_hash: string | null;
  code_expires_at: string | null;
  code_sent_at: string | null;
  failed_attempts: number;
  verified_at: string | null;
};

// The generated Database types don't include the waitlist table yet, so go
// through an untyped handle for this one table.
function waitlistTable() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (supabaseAdmin as any).from("waitlist");
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function makeSecureCode(): string {
  const n = (crypto.getRandomValues(new Uint32Array(1))[0] ?? 0) % 900000;
  return String(100000 + n);
}

async function hashCode(email: string, code: string): Promise<string> {
  const bytes = new TextEncoder().encode(`${email}:${code}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function findRow(email: string): Promise<WaitlistRow | null> {
  const { data, error } = await waitlistTable()
    .select(
      "email, code_hash, code_expires_at, code_sent_at, failed_attempts, verified_at",
    )
    .eq("email", email)
    .maybeSingle();
  if (error) throw new Error(`waitlist lookup failed: ${error.message}`);
  return (data as WaitlistRow | null) ?? null;
}

async function sendCodeEmail(to: string, firstName: string, code: string) {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) throw new Error("Missing RESEND_API_KEY");
  const from = process.env["WAITLIST_FROM_EMAIL"] || "Leasy <hello@leasy.life>";
  const minutes = Math.round(CODE_TTL_MS / 60000);
  const safeName = firstName.replace(/[<>&"]/g, "");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Your Leasy code: ${code}`,
      text: `Hi ${safeName},\n\nYour Leasy verification code is ${code}. It expires in ${minutes} minutes.\n\nIf you didn't sign up for the Leasy waitlist, you can ignore this email.\n`,
      html: `<p>Hi ${safeName},</p><p>Your Leasy verification code is:</p><p style="font-size:28px;font-weight:bold;letter-spacing:6px">${code}</p><p>It expires in ${minutes} minutes.</p><p style="color:#666">If you didn't sign up for the Leasy waitlist, you can ignore this email.</p>`,
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Resend error ${res.status}: ${body.slice(0, 300)}`);
  }
}

// A short, secret-free reason shown under the error so setup problems can be
// told apart (missing setting, database, or email) without reading server logs.
function describeFailure(err: unknown): string {
  const message = err instanceof Error ? err.message : String(err);
  let reason: string;
  if (message.startsWith("Missing")) reason = `setup: ${message.split(".")[0]}`;
  else if (message.startsWith("waitlist"))
    reason = `database: ${message.replace(/^waitlist \w+ failed: /, "")}`;
  else if (message.startsWith("Resend error"))
    reason = `email: ${message.replace(/^Resend error /, "")}`;
  else reason = `other: ${message}`;
  return reason
    .replace(/(sb_secret_|re_)[A-Za-z0-9_-]+/g, "[hidden]")
    .slice(0, 160);
}

export async function requestWaitlistCode(
  input: WaitlistInput,
): Promise<RequestCodeResult> {
  const email = normalizeEmail(input.email);
  const now = Date.now();

  try {
    const existing = await findRow(email);
    if (existing?.verified_at) {
      return { ok: true, alreadyConfirmed: true, expiresAt: now };
    }
    if (
      existing?.code_sent_at &&
      now - Date.parse(existing.code_sent_at) < RESEND_COOLDOWN_MS
    ) {
      return {
        ok: false,
        error:
          "We just sent you a code. Wait a minute before asking for another.",
      };
    }

    const code = makeSecureCode();
    const expiresAt = now + CODE_TTL_MS;
    const { error } = await waitlistTable().upsert(
      {
        email,
        first_name: input.firstName.trim(),
        role: input.role,
        university: input.schools.join(SCHOOL_SEPARATOR),
        looking_for: input.lookingFor,
        code_hash: await hashCode(email, code),
        code_expires_at: new Date(expiresAt).toISOString(),
        code_sent_at: new Date(now).toISOString(),
        failed_attempts: 0,
        updated_at: new Date(now).toISOString(),
      },
      { onConflict: "email" },
    );
    if (error) throw new Error(`waitlist save failed: ${error.message}`);

    await sendCodeEmail(email, input.firstName.trim(), code);
    return { ok: true, alreadyConfirmed: false, expiresAt };
  } catch (err) {
    console.error("[waitlist] requestWaitlistCode", err);
    return {
      ok: false,
      error:
        "We couldn't send your code right now. Please try again in a few minutes. " +
        `(Details: ${describeFailure(err)})`,
    };
  }
}

export async function verifyWaitlistCode(
  rawEmail: string,
  code: string,
): Promise<VerifyCodeResult> {
  const email = normalizeEmail(rawEmail);
  try {
    const row = await findRow(email);
    if (row?.verified_at) return { ok: true };
    if (!row?.code_hash || !row.code_expires_at) {
      return { ok: false, error: "Ask for a new code and try again." };
    }
    if (Date.now() > Date.parse(row.code_expires_at)) {
      return { ok: false, error: "That code expired. Send a new one." };
    }
    if (row.failed_attempts >= MAX_ATTEMPTS) {
      return { ok: false, error: "Too many wrong tries. Send a new code." };
    }

    const matches = constantTimeEqual(
      await hashCode(email, code.trim()),
      row.code_hash,
    );
    const nowIso = new Date().toISOString();
    if (!matches) {
      await waitlistTable()
        .update({
          failed_attempts: row.failed_attempts + 1,
          updated_at: nowIso,
        })
        .eq("email", email);
      return {
        ok: false,
        error: "That code doesn't match. Check your email and try again.",
      };
    }

    const { error } = await waitlistTable()
      .update({
        verified_at: nowIso,
        code_hash: null,
        code_expires_at: null,
        updated_at: nowIso,
      })
      .eq("email", email);
    if (error) throw new Error(`waitlist verify failed: ${error.message}`);
    return { ok: true };
  } catch (err) {
    console.error("[waitlist] verifyWaitlistCode", err);
    return {
      ok: false,
      error: `Something went wrong. Please try again. (Details: ${describeFailure(err)})`,
    };
  }
}
