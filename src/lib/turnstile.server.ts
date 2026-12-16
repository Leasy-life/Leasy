// Server-only Cloudflare Turnstile check: confirms a signup came from a real
// browser, not a bot. Turned on only when TURNSTILE_SECRET_KEY is set, so the
// waitlist keeps working before the keys are added in Cloudflare.

export function turnstileSiteKey(): string | null {
  return process.env["TURNSTILE_SITE_KEY"]?.trim() || null;
}

export async function passesTurnstile(
  token: string | undefined,
): Promise<boolean> {
  const secret = process.env["TURNSTILE_SECRET_KEY"]?.trim();
  if (!secret) return true;
  if (!token) return false;
  try {
    const body = new FormData();
    body.append("secret", secret);
    body.append("response", token);
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body,
      },
    );
    const data = (await res.json()) as {
      success?: boolean;
      "error-codes"?: string[];
    };
    if (!data.success)
      console.warn("[turnstile] rejected", data["error-codes"]);
    return data.success === true;
  } catch (err) {
    console.error("[turnstile] siteverify failed", err);
    return false;
  }
}
