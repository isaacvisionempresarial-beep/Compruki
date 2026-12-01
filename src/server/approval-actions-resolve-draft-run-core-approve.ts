import type { ResolveApprovalState } from "@/server/approval-actions-types";
import type { PendingContentDraftRow } from "@/server/approval-actions-resolve-draft-persist";
import { applyResolvedDraftToCatalog } from "@/server/approval-actions-resolve-draft-catalog";
import { recordResolvedDraftRun } from "@/server/approval-actions-resolve-draft-run-record";

export async function finishResolvedDraft(input: {
  decision: "approve" | "reject";
  userId: string;
  actorName: string;
  data: PendingContentDraftRow;
  title: string;
  body: string;
  cta: string;
  edited: boolean;
  tenantId: string;
  id: string;
}): Promise<ResolveApprovalState> {
  let applyNote = "";
  if (input.decision === "approve") {
    const applied = await applyResolvedDraftToCatalog(
      input.data,
      input.title,
      input.body,
      input.cta,
      input.actorName,
      input.tenantId,
      input.id,
    );
    if (applied.error) return { error: applied.error, message: null };
    applyNote = applied.applyNote;
  }

  return recordResolvedDraftRun({
    decision: input.decision,
    userId: input.userId,
    actorName: input.actorName,
    productSku: input.data.product_sku,
    channel: input.data.channel,
    applyNote,
    edited: input.edited,
  });
}
