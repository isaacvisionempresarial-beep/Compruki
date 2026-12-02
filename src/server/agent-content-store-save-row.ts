import { getPilotTenantId } from "@/server/tenant";
import type { ContentChannel, ContentDraftSource, ProductFacts } from "@/server/agent-content-types";

export type PersistContentDraftInput = {
  facts: ProductFacts; channel: ContentChannel; title: string; body: string; cta: string;
  source: ContentDraftSource; createdBy?: string | null; authorName?: string | null;
};

export async function contentDraftRow(input: PersistContentDraftInput) {
  return {
    tenant_id: await getPilotTenantId(), product_sku: input.facts.sku, channel: input.channel, title: input.title.trim().slice(0, 200), body: input.body.trim().slice(0, 4000),
    cta: input.cta.trim().slice(0, 120), source: input.source, review_status: "pending",
    created_by: input.createdBy ?? null, author_name: input.authorName?.trim().slice(0, 120) || undefined,
  };
}
