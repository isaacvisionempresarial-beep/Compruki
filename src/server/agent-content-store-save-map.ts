import type { ContentChannel, SavedContentDraft } from "@/server/agent-content-types";
import { mapReviewStatus } from "@/server/agent-content-store-map";

export function mapInsertedContentDraft(
  data: Record<string, unknown>,
  storedAuthor: string | null | undefined,
): SavedContentDraft {
  return {
    id: String(data.id),
    productSku: String(data.product_sku),
    channel: data.channel as ContentChannel,
    title: String(data.title ?? ""),
    body: String(data.body ?? ""),
    cta: String(data.cta ?? ""),
    source: data.source === "openai" ? "openai" : "plantilla",
    createdAt: String(data.created_at),
    reviewStatus: mapReviewStatus(data.review_status),
    reviewedBy: null,
    reviewedAt: null,
    authorName: storedAuthor ?? null,
  };
}
