export type InquiryStage =
  | "idle"
  | "awaiting_poster" // poster has 48h to respond
  | "pick_time" // poster responded, user picks a tour slot
  | "awaiting_confirm" // poster has 24h to confirm the booking
  | "tour_confirmed"
  | "post_tour" // user has 48h to decide
  | "in_review" // moved into landlord review
  | "passed" // user moved on
  | "expired"; // a deadline lapsed, access lost

export type InquiryState = {
  stage: InquiryStage;
  slot?: string | undefined;
  deadlineHours: number;
};

export const STAGE_COPY: Record<InquiryStage, { label: string; detail: string }> = {
  idle: { label: "Not contacted", detail: "Send an inquiry to open a 48-hour response window." },
  awaiting_poster: {
    label: "Waiting on poster",
    detail: "They have 48 hours to reply or the listing is released and the chat disappears.",
  },
  pick_time: {
    label: "Poster replied",
    detail: "Choose one of the tour windows they offered.",
  },
  awaiting_confirm: {
    label: "Waiting on confirmation",
    detail: "The poster has 24 hours to confirm your requested tour time.",
  },
  tour_confirmed: { label: "Tour confirmed", detail: "Your tour is locked in." },
  post_tour: {
    label: "Decision window",
    detail: "You have 48 hours to move into landlord review or pass on this house.",
  },
  in_review: { label: "In landlord review", detail: "Your application is with the landlord." },
  passed: { label: "Passed", detail: "You moved on. The chat has been closed." },
  expired: { label: "Window expired", detail: "Access to this house and the chat were removed." },
};
