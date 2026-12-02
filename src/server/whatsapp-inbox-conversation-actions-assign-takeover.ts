"use server";
import { emptyInboxAction, requireWhatsAppAccess, type InboxActionState } from "@/server/whatsapp-inbox-pack";
import { runTakeOverInboxBot } from "@/server/whatsapp-inbox-conversation-actions-assign-takeover-run";
/** Pausa el bot sin enviar mensaje (el asesor lee / responde). */
export async function takeOverInboxBotAction(_state: InboxActionState, formData: FormData): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess(); if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "").trim(); if (!conversationId) return emptyInboxAction("Falta el chat.");
  return runTakeOverInboxBot(access, conversationId, formData);
}
