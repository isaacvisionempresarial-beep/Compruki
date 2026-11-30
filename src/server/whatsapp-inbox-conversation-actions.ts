"use server";

import { revalidatePath } from "next/cache";
import { isFollowupStageId } from "@/lib/crm-pipeline";
import {
  assignConversation,
  markAllInboxRead,
  openConversationByPhone,
  updateConversationContactName,
  updateConversationPipeline,
  type InboxPressureFilter,
} from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

const PRESSURE_FILTERS = new Set<string>([
  "mine",
  "unassigned",
  "unread",
  "awaiting",
  "urgent",
  "template",
  "bot",
]);

export async function selectInboxConversationAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const activeId = String(formData.get("conversationId") || "") || null;
  const data = await pack(access.tenantId, activeId);
  return { error: null, ok: null, ...data };
}

export async function assignInboxConversationAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  try {
    const assigned = await assignConversation(
      access.tenantId,
      conversationId,
      String(formData.get("assignedTo") || ""),
    );
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    const data = await pack(access.tenantId, conversationId);
    return {
      error: null,
      ok:
        assigned.syncWarning ||
        "Responsable actualizado. En CRM solo se mueven seguimientos libres o del dueño anterior.",
      ...data,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      error: error instanceof Error ? error.message : "No se pudo asignar.",
      ok: null,
      ...data,
    };
  }
}

/** Pausa el bot sin enviar mensaje (el asesor lee / responde). */
export async function takeOverInboxBotAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "").trim();
  if (!conversationId) return emptyInboxAction("Falta el chat.");
  try {
    const { markHumanTookOverWhatsApp } = await import("@/server/whatsapp-bot");
    await markHumanTookOverWhatsApp(access.tenantId, conversationId);
    if (!String(formData.get("skipAssign") || "")) {
      await assignConversation(access.tenantId, conversationId, access.user.id).catch(() => undefined);
    }
    revalidatePath("/panel/inbox");
    const filterRaw = String(formData.get("filter") || "").trim().toLowerCase();
    const pressureFilter = PRESSURE_FILTERS.has(filterRaw)
      ? (filterRaw as InboxPressureFilter)
      : null;
    const data = await pack(access.tenantId, conversationId, {
      pressureFilter,
      actorUserId: access.user.id,
    });
    return {
      error: null,
      ok: "Bot pausado. Este chat es tuyo; el bot ya no responde aquí.",
      ...data,
    };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId);
    return {
      error: error instanceof Error ? error.message.slice(0, 160) : "No se pudo tomar el chat.",
      ok: null,
      ...data,
    };
  }
}

export async function renameInboxContactAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  try {
    await updateConversationContactName(
      access.tenantId,
      conversationId,
      String(formData.get("contactName") || ""),
    );
    revalidatePath("/panel/inbox");
    const data = await pack(access.tenantId, conversationId);
    return { error: null, ok: "Nombre del contacto guardado.", ...data };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      error: error instanceof Error ? error.message : "No se pudo guardar el nombre.",
      ok: null,
      ...data,
    };
  }
}

export async function markAllInboxReadAction(
  _state: InboxActionState,
  _formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  try {
    const cleared = await markAllInboxRead(access.tenantId);
    revalidatePath("/panel/inbox");
    revalidatePath("/panel");
    const data = await pack(access.tenantId, null);
    return {
      error: null,
      ok: cleared > 0 ? `${cleared} chat(s) marcados como leídos.` : "No había no leídos.",
      ...data,
    };
  } catch (error) {
    const data = await pack(access.tenantId, null);
    return {
      error: error instanceof Error ? error.message : "No se pudo marcar leídos.",
      ok: null,
      ...data,
    };
  }
}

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
