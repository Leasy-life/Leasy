// Server-only: emails contact-form messages to the Leasy team through Resend.
// The inbox address lives only here (or in the CONTACT_TO_EMAIL secret), so it
// never reaches the browser.
import type { ContactInput } from "./contact";
import { passesTurnstile } from "./turnstile.server";

const DEFAULT_TO = "sameer.e@leasy.life";

export type ContactResult = { ok: true } | { ok: false; error: string };

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function sendContactMessage(
  input: ContactInput,
): Promise<ContactResult> {
  if (!(await passesTurnstile(input.turnstileToken))) {
    return {
      ok: false,
      error:
        "We couldn't confirm you're a real person. Refresh the page and try again.",
    };
  }
  try {
    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) throw new Error("Missing RESEND_API_KEY");
    const to = process.env["CONTACT_TO_EMAIL"]?.trim() || DEFAULT_TO;
    const from =
      process.env["WAITLIST_FROM_EMAIL"] || "Leasy <hello@leasy.life>";
    const subject = input.subject.replace(/[\r\n]+/g, " ");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `[Leasy contact] ${subject}`,
        text: `From: ${input.email}\n\n${input.message}\n`,
        html: `<p><strong>From:</strong> ${escapeHtml(input.email)}</p><p style="white-space:pre-wrap">${escapeHtml(input.message)}</p><p style="color:#666">Reply to this email to answer them.</p>`,
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(`Resend error ${res.status}: ${body.slice(0, 300)}`);
    }
    return { ok: true };
  } catch (err) {
    console.error("[contact] sendContactMessage", err);
    return {
      ok: false,
      error:
        "We couldn't send your message right now. Please try again in a few minutes.",
    };
  }
}
