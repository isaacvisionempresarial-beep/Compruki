import type { DraftReviewStatus } from "@/server/agent-content-types";

export function mapReviewStatus(value: unknown): DraftReviewStatus {
  if (value === "approved" || value === "rejected" || value === "pending") return value;
  return "pending";
}

export function isOptionalDraftColumn(message: string) {
  return message.includes("author_name") || message.includes("reviewed_by") || message.includes("reviewed_at");
}
