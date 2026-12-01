import type { ResolveApprovalState } from "@/server/approval-actions-types";
import {
  finalizeContentDraftReview,
  loadPendingContentDraft,
} from "@/server/approval-actions-resolve-draft-persist";
import { applyResolvedDraftToCatalog } from "@/server/approval-actions-resolve-draft-catalog";
import { recordResolvedDraftRun } from "@/server/approval-actions-resolve-draft-run-record";
import { readResolvedDraftFields } from "@/server/approval-actions-resolve-draft-run-fields";
import { getPilotTenantId } from "@/server/tenant";

export async function resolveDraftCore(
  id: string,
  decision: "approve" | "reject",
  userId: string,
  actorName: string,
  formData: FormData,
): Promise<ResolveApprovalState> {
  const tenantId = await getPilotTenantId();
  const loaded = await loadPendingContentDraft(tenantId, id);
  if (loaded.error || !loaded.draft) return { error: loaded.error ?? "Ese borrador ya no está pendiente.", message: null };
  const current = loaded.draft;
  const { title, body, cta, edited } = readResolvedDraftFields(formData, current);

  if (decision === "approve" && !title.trim() && !body.trim()) {
    return { error: "El borrador necesita título o cuerpo para escribirse en el catálogo.", message: null };
  }

  const finalized = await finalizeContentDraftReview({
    tenantId,
    id,
    reviewStatus: decision === "approve" ? "approved" : "rejected",
    title,
    body,
    cta,
    reviewedBy: actorName.slice(0, 120),
    reviewedAt: new Date().toISOString(),
  });
  if (finalized.error || !finalized.draft) {
    return { error: finalized.error ?? "Ese borrador ya no está pendiente.", message: null };
  }
  const data = finalized.draft;

  let applyNote = "";
  if (decision === "approve") {
    const applied = await applyResolvedDraftToCatalog(data, title, body, cta, actorName, tenantId, id);
    if (applied.error) return { error: applied.error, message: null };
    applyNote = applied.applyNote;
  }

  return recordResolvedDraftRun({
    decision,
    userId,
    actorName,
    productSku: data.product_sku,
    channel: data.channel,
    applyNote,
    edited,
  });
}
