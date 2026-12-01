"use server";

import { revalidatePath } from "next/cache";
import { isFollowupStageId } from "@/lib/crm-pipeline";
import { moveFollowupStage } from "@/server/followups";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

function revalidateInboxCrm() {
  revalidatePath("/panel/inbox");
  revalidatePath("/panel/clientes");
  revalidatePath("/panel");
}

export async function moveInboxFollowupStageAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const followupId = String(formData.get("followupId") || "");
  const stageRaw = String(formData.get("stage") || "").trim();
  if (!followupId) return emptyInboxAction("Falta el seguimiento.");
  if (!isFollowupStageId(stageRaw)) return emptyInboxAction("Etapa no válida.");
  try {
    const result = await moveFollowupStage({ id: followupId, stage: stageRaw });
    if (result.error) {
      const data = await pack(access.tenantId, conversationId || null);
      return { ...data, error: result.error, ok: null, draft: null };
    }
    revalidateInboxCrm();
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: null,
      ok: result.syncWarning || "Etapa CRM actualizada.",
      draft: null,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      ...data,
      error: error instanceof Error ? error.message : "No se pudo mover la etapa.",
      ok: null,
      draft: null,
    };
  }
}
