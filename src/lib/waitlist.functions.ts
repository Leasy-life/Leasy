// Server functions the waitlist form calls. The handlers run only on the
// server; the browser gets a small RPC stub.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { waitlistSchema } from "./waitlist";

export const requestWaitlistCodeFn = createServerFn({ method: "POST" })
  .validator(waitlistSchema)
  .handler(async ({ data }) => {
    const { requestWaitlistCode } = await import("./waitlist.server");
    return requestWaitlistCode(data);
  });

export const getTurnstileSiteKeyFn = createServerFn({ method: "GET" }).handler(
  async () => {
    const { turnstileSiteKey } = await import("./turnstile.server");
    return { siteKey: turnstileSiteKey() };
  },
);

const verifySchema = z.object({
  email: z.string().trim().email().max(255),
  code: z.string().regex(/^\d{6}$/),
});

export const verifyWaitlistCodeFn = createServerFn({ method: "POST" })
  .validator(verifySchema)
  .handler(async ({ data }) => {
    const { verifyWaitlistCode } = await import("./waitlist.server");
    return verifyWaitlistCode(data.email, data.code);
  });
