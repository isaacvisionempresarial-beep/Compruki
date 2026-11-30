"use server";

import { revalidatePath } from "next/cache";
import { normalizeCrmPhone, recentOrdersForPhone } from "@/lib/crm-contacts";
import { createFollowup } from "@/server/followups";
import { listOrders } from "@/server/order-store";
import { getInboxConversation } from "@/server/whatsapp-inbox";
import { dueAtFromInboxPreset, readInboxFollowupPriority } from "@/server/whatsapp-inbox-crm-actions-shared";
import {
  emptyInboxAction,
  pack,
  requireWhatsAppAccess,
  type InboxActionState,
} from "@/server/whatsapp-inbox-pack";

export async function createFollowupFromInboxAction(
  _state: InboxActionState,
  formData: FormData,
): Promise<InboxActionState> {
  const access = await requireWhatsAppAccess();
  if (!access) return emptyInboxAction("Sin permiso WhatsApp.");
  const conversationId = String(formData.get("conversationId") || "");
  const conversation = await getInboxConversation(access.tenantId, conversationId);
  if (!conversation) {
    const data = await pack(access.tenantId, null);
    return { error: "Conversación no encontrada.", ok: null, ...data };
  }
  const note = String(formData.get("note") || "").trim() || "Seguimiento desde Inbox WhatsApp";
  const duePreset = String(formData.get("duePreset") || "").trim();
  const dueAtRaw = String(formData.get("dueAt") || "").trim();
  const dueAt = dueAtFromInboxPreset(duePreset, dueAtRaw);
  const priority = readInboxFollowupPriority(String(formData.get("priority") || "normal"));
  const assignSelf = String(formData.get("assignSelf") || "") === "1";
  const localPhone =
    conversation.phone.startsWith("57") && conversation.phone.length === 12
      ? conversation.phone.slice(2)
      : conversation.phone;
  const phoneKey = normalizeCrmPhone(localPhone) || localPhone;
  const orders = await listOrders().catch(() => []);
  const latestOrder = recentOrdersForPhone(orders, conversation.phone).shown[0];
  const result = await createFollowup({
    phone: phoneKey,
    customerName: conversation.contactName || conversation.phone,
    orderNumber: latestOrder?.number || "",
    note,
    stage: conversation.pipelineStage,
    createdBy: access.actorName,
    dueAt,
    priority,
    assignedTo: assignSelf ? access.user.id : "",
  });
  const data = await pack(access.tenantId, conversationId);
  if (result.error) return { error: result.error, ok: null, ...data };
  revalidatePath("/panel/inbox");
  revalidatePath("/panel/clientes");
  if (result.syncWarning) {
    return { error: null, ok: result.syncWarning, ...data };
  }
  const ok =
    duePreset === "tomorrow"
      ? "Seguimiento creado · vence mañana."
      : duePreset === "today"
        ? "Seguimiento creado · vence hoy."
        : duePreset === "plus2"
          ? "Seguimiento creado · vence en 2 días."
          : duePreset === "plus7"
            ? "Seguimiento creado · vence en 7 días."
            : "Seguimiento creado.";
  return { error: null, ok, ...data };
}