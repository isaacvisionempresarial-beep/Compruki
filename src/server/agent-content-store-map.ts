import type { ContentChannel, SavedContentDraft } from "@/server/agent-content-types";
import type { DraftListRow } from "@/server/agent-content-store-map-types";
import { mapReviewStatus } from "@/server/agent-content-store-map-status";

export type { DraftListRow } from "@/server/agent-content-store-map-types";
export { isOptionalDraftColumn, mapReviewStatus } from "@/server/agent-content-store-map-status";

export function mapSavedDraft(row: DraftListRow): SavedContentDraft {
  return {
    id: String(row.id), productSku: String(row.product_sku), channel: row.channel as ContentChannel,
    title: String(row.title ?? ""), body: String(row.body ?? ""), cta: String(row.cta ?? ""),
    source: row.source === "openai" ? "openai" : "plantilla",
    createdAt: String(row.created_at),
    reviewStatus: mapReviewStatus(row.review_status),
    reviewedBy: typeof row.reviewed_by === "string" && row.reviewed_by.trim() ? row.reviewed_by.trim() : null,
    reviewedAt: typeof row.reviewed_at === "string" && row.reviewed_at ? row.reviewed_at : null,
    authorName: typeof row.author_name === "string" && row.author_name.trim() ? row.author_name.trim() : null,
  };
}
