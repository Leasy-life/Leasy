// Branded verification-code email for the waitlist. Kept deliberately light
// (one hosted logo, table layout, inline styles, plain-text twin) so strict
// school mail filters treat it like a normal transactional email.

export type CodeEmail = { subject: string; html: string; text: string };

const COLORS = {
  page: "#f4f3fb",
  card: "#ffffff",
  text: "#192133",
  muted: "#5d6577",
  primary: "#7048fd",
  codeBg: "#f1edff",
  border: "#e6e3f3",
};

const FONT =
  "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderCodeEmail(opts: {
  firstName: string;
  code: string;
  minutes: number;
  siteUrl?: string | undefined;
}): CodeEmail {
  const siteUrl = (opts.siteUrl || "https://leasy.life").replace(/\/+$/, "");
  const name = escapeHtml(opts.firstName.trim());
  const code = escapeHtml(opts.code);
  const minutes = opts.minutes;
  const logoUrl = `${siteUrl}/email/leasy-logo.png`;

  const subject = `${opts.code} is your Leasy code`;

  const text = [
    `Hi ${opts.firstName.trim()},`,
    "",
    `Your Leasy verification code is: ${opts.code}`,
    "",
    `Enter it on the sign-up page to confirm your spot on the waitlist. It expires in ${minutes} minutes.`,
    "",
    "If you didn't sign up for Leasy, you can ignore this email.",
    "",
    "Leasy: safe, simple off-campus housing for students",
    siteUrl,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${code} is your Leasy code</title>
</head>
<body style="margin:0;padding:0;background:${COLORS.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Your code is ${code}. It expires in ${minutes} minutes.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COLORS.page};">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:480px;">
<tr><td align="center" style="padding:0 0 24px;">
<a href="${siteUrl}" style="text-decoration:none;"><img src="${logoUrl}" width="120" height="45" alt="Leasy" style="display:block;border:0;width:120px;height:auto;color:${COLORS.primary};font:bold 28px ${FONT};"></a>
</td></tr>
<tr><td style="background:${COLORS.card};border:1px solid ${COLORS.border};border-radius:16px;padding:36px 32px;font-family:${FONT};color:${COLORS.text};">
<p style="margin:0 0 8px;font-size:22px;line-height:30px;font-weight:700;">Confirm your spot, ${name}</p>
<p style="margin:0 0 24px;font-size:15px;line-height:24px;color:${COLORS.muted};">Enter this code on the Leasy sign-up page to join the waitlist.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td align="center" style="background:${COLORS.codeBg};border-radius:12px;padding:20px 12px;">
<span style="font-family:${FONT};font-size:34px;line-height:40px;font-weight:700;letter-spacing:10px;color:${COLORS.primary};">${code}</span>
</td></tr>
</table>
<p style="margin:24px 0 0;font-size:14px;line-height:22px;color:${COLORS.muted};">This code expires in ${minutes} minutes. If you didn't sign up for Leasy, you can safely ignore this email.</p>
</td></tr>
<tr><td align="center" style="padding:24px 16px 0;font-family:${FONT};font-size:12px;line-height:18px;color:${COLORS.muted};">
Leasy: safe, simple off-campus housing for students<br>
<a href="${siteUrl}" style="color:${COLORS.primary};text-decoration:none;">${siteUrl.replace(/^https?:\/\//, "")}</a>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  return { subject, html, text };
}
