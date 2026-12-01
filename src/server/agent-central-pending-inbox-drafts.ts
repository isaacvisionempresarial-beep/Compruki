import { listPendingContentDrafts } from "@/server/agent-content";
import { previewContentDraftsAgainstCatalog } from "@/server/catalog-store";
import type { PendingApproval } from "@/server/agent-central-types";
import { pendingDraftApproval } from "@/server/agent-central-pending-inbox-drafts-item";

export async function listPendingDraftApprovals(): Promise<PendingApproval[]> {
  const drafts = await listPendingContentDrafts(8);
  const comparisons = await previewContentDraftsAgainstCatalog(
    drafts.map((d) => ({ sku: d.productSku, channel: d.channel, title: d.title, body: d.body, cta: d.cta })),
  );

  return drafts.map((draft, index) => {
    const comparison = comparisons[index] ?? {
      error: `No encontré ${draft.productSku} en el catálogo local.`, diffs: [], applyTarget: "", fallbackTitle: "",
    };
    return pendingDraftApproval(draft, comparison);
  });
}
