import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact";

export const sendContactMessageFn = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    const { sendContactMessage } = await import("./contact.server");
    return sendContactMessage(data);
  });
