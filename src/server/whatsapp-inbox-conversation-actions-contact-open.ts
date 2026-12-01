"use server";

import { revalidatePath } from "next/cache";
import { isFollowupStageId } from "@/lib/crm-pipeline";
import {
  openConversationByPhone,
  updateConversationPipeline,
} from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

export async function updateInboxStageAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const stage = String(formData.get("stage") || "");
  const statusRaw = String(formData.get("status") || "");
  if (!isFollowupStageId(stage)) {
    const data = await pack(access.tenantId, conversationId || null);
    return { error: "Etapa no válida.", ok: null, ...data };
  }
  try {
    const pipeline = await updateConversationPipeline(
      access.tenantId,
      conversationId,
      stage,
      statusRaw === "closed" || statusRaw === "pending" || statusRaw === "open" ? statusRaw : undefined,
    );
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    const data = await pack(access.tenantId, conversationId);
    return {
      error: null,
      ok:
        pipeline.syncWarning ||
        "Pipeline actualizado. En CRM solo se mueven seguimientos que estaban en la misma etapa del chat.",
      ...data,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      error: error instanceof Error ? error.message : "No se pudo actualizar.",
      ok: null,
      ...data,
    };
  }
}

export async function openInboxByPhoneAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  try {
    const conversation = await openConversationByPhone(
      access.tenantId,
      String(formData.get("phone") || ""),
      String(formData.get("contactName") || ""),
    );
    revalidatePath("/panel/inbox");
    const data = await pack(access.tenantId, conversation.id);
    return { error: null, ok: "Conversación lista.", ...data };
  } catch (error) {
    const data = await pack(access.tenantId, null);
    return {
      error: error instanceof Error ? error.message : "No se pudo abrir.",
      ok: null,
      ...data,
    };
  }
}