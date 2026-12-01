"use server";

import { revalidatePath } from "next/cache";
import { advancePipelineOnOperatorOutbound } from "@/server/followups";
import {
  assignConversation,
  getInboxConversation,
  sendInboxTemplate,
  sendInboxText,
} from "@/server/whatsapp-inbox";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

export async function sendInboxMessageAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");

  const conversationId = String(formData.get("conversationId") || "");
  // Si hay hidden + botón submit, get() puede devolver el primero; preferimos el último.
  const modeParts = formData.getAll("mode").map((part) => String(part));
  const mode = modeParts[modeParts.length - 1] || "text";
  try {
    if (mode === "template") {
      await sendInboxTemplate({
        tenantId: access.tenantId,
        conversationId,
        templateName: String(formData.get("templateName") || ""),
        language: String(formData.get("language") || "es"),
        values: String(formData.get("templateValues") || "")
          .split("|")
          .map((part) => part.trim())
          .filter(Boolean),
        actorName: access.actorName,
      });
    } else {
      await sendInboxText({
        tenantId: access.tenantId,
        conversationId,
        body: String(formData.get("body") || ""),
        actorName: access.actorName,
      });
    }
    // Si nadie lo tenía, al responder queda en tu bandeja.
    const conversation = await getInboxConversation(access.tenantId, conversationId);
    if (conversation && !conversation.assignedTo && access.user.id) {
      await assignConversation(access.tenantId, conversationId, access.user.id).catch(() => undefined);
    }
    if (conversation?.phone) {
      await advancePipelineOnOperatorOutbound({
        tenantId: access.tenantId,
        phone: conversation.phone,
      }).catch(() => undefined);
    }
    revalidatePath("/panel/inbox");
    revalidatePath("/panel/clientes");
    const data = await pack(access.tenantId, conversationId);
    return { error: null, ok: "Mensaje enviado.", ...data };
  } catch (error) {
    const data = await pack(access.tenantId, conversationId || null);
    return {
      error: error instanceof Error ? error.message : "No se pudo enviar.",
      ok: null,
      ...data,
    };
  }
}
