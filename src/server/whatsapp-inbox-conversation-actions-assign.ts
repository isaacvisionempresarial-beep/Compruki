"use server";

import { revalidatePath } from "next/cache";
import { assignConversation } from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";
import { readPressureFilter } from "@/server/whatsapp-inbox-conversation-actions-shared";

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
    const pressureFilter = readPressureFilter(String(formData.get("filter") || ""));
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