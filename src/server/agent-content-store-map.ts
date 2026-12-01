import type { ContentChannel, DraftReviewStatus, SavedContentDraft } from "@/server/agent-content-types";

export type DraftListRow = {
  id: unknown;
  product_sku: unknown;
  channel: unknown;
  title: unknown;
  body: unknown;
  cta: unknown;
  source?: unknown;
  created_at: unknown;
  review_status?: unknown;
  reviewed_by?: unknown;
  reviewed_at?: unknown;
  author_name?: unknown;
};

export function mapReviewStatus(value: unknown): DraftReviewStatus {
  if (value === "approved" || value === "rejected" || value === "pending") return value;
  return "pending";
}

export function mapSavedDraft(row: DraftListRow): SavedContentDraft {
  return {
    id: String(row.id),
    productSku: String(row.product_sku),
    channel: row.channel as ContentChannel,
    title: String(row.title ?? ""),
    body: String(row.body ?? ""),
    cta: String(row.cta ?? ""),
    source: row.source === "openai" ? "openai" : "plantilla",
    createdAt: String(row.created_at),
    reviewStatus: mapReviewStatus(row.review_status),
    reviewedBy: typeof row.reviewed_by === "string" && row.reviewed_by.trim() ? row.reviewed_by.trim() : null,
    reviewedAt: typeof row.reviewed_at === "string" && row.reviewed_at ? row.reviewed_at : null,
    authorName: typeof row.author_name === "string" && row.author_name.trim() ? row.author_name.trim() : null,
  };
}

export function isOptionalDraftColumn(message: string) {
  return message.includes("author_name") || message.includes("reviewed_by") || message.includes("reviewed_at");
}