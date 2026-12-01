import { revalidatePath } from "next/cache";
import { recordAgentRun } from "@/server/agent-runs";
import { getPilotTenantId } from "@/server/tenant";
import type { ResolveApprovalState } from "@/server/approval-actions-types";
import { clipDraftField } from "@/server/approval-actions-resolve-draft-shared";
import {
  finalizeContentDraftReview,
  loadPendingContentDraft,
} from "@/server/approval-actions-resolve-draft-persist";
import { applyResolvedDraftToCatalog } from "@/server/approval-actions-resolve-draft-catalog";

export async function resolveDraft(
  id: string,
  decision: "approve" | "reject",
  userId: string,
  actorName: string,
  role: "owner" | "operator",
  formData: FormData,
): Promise<ResolveApprovalState> {
  if (decision === "approve" && role !== "owner") {
    return {
      error: "Solo el propietario puede aprobar un borrador y escribirlo en el catálogo.",
      message: null,
    };
  }

  try {
    const tenantId = await getPilotTenantId();
    const loaded = await loadPendingContentDraft(tenantId, id);
    if (loaded.error || !loaded.draft) return { error: loaded.error ?? "Ese borrador ya no está pendiente.", message: null };
    const current = loaded.draft;

    const title = clipDraftField(formData.get("title"), current.title, 200);
    const body = clipDraftField(formData.get("body"), current.body, 4000);
    const cta = clipDraftField(formData.get("cta"), current.cta, 120);
    const edited =
      title !== String(current.title ?? "") ||
      body !== String(current.body ?? "") ||
      cta !== String(current.cta ?? "");

    if (decision === "approve" && !title.trim() && !body.trim()) {
      return { error: "El borrador necesita título o cuerpo para escribirse en el catálogo.", message: null };
    }

    const reviewStatus = decision === "approve" ? "approved" : "rejected";
    const reviewedBy = actorName.slice(0, 120);
    const reviewedAt = new Date().toISOString();
    const finalized = await finalizeContentDraftReview({
      tenantId,
      id,
      reviewStatus,
      title,
      body,
      cta,
      reviewedBy,
      reviewedAt,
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

    const editNote = edited ? " · texto editado en bandeja" : "";
    await recordAgentRun({
      agentId: "AG-03",
      status: decision === "approve" ? "succeeded" : "cancelled",
      summary:
        decision === "approve"
          ? `Borrador aprobado · ${data.product_sku} · ${data.channel} · ${applyNote}${editNote}`
          : `Borrador rechazado · ${data.product_sku} · ${data.channel}${editNote}`,
      createdBy: userId,
      actorName,
    });

    revalidatePath("/panel/agentes");
    revalidatePath("/panel");
    return {
      error: null,
      message:
        decision === "approve"
          ? `Borrador ${data.channel} de ${data.product_sku} aprobado. ${applyNote}${edited ? " Se usó el texto editado." : ""}`
          : `Borrador ${data.channel} de ${data.product_sku} rechazado.`,
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo resolver el borrador.",
      message: null,
    };
  }
}