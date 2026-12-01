import type { ResolveApprovalState } from "@/server/approval-actions-types";
import {
  finalizeContentDraftReview,
  loadPendingContentDraft,
} from "@/server/approval-actions-resolve-draft-persist";
import { finishResolvedDraft } from "@/server/approval-actions-resolve-draft-run-core-approve";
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

  return finishResolvedDraft({
    decision,
    userId,
    actorName,
    data: finalized.draft,
    title,
    body,
    cta,
    edited,
    tenantId,
    id,
  });
}
