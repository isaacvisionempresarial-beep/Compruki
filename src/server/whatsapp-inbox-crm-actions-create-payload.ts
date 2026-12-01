import { normalizeCrmPhone, recentOrdersForPhone } from "@/lib/crm-contacts";
import { createFollowup } from "@/server/followups";
import { listOrders } from "@/server/order-store";
import { dueAtFromInboxPreset, readInboxFollowupPriority } from "@/server/whatsapp-inbox-crm-actions-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";

export async function createFollowupFromConversation(input: {
  conversation: InboxConversation;
  formData: FormData;
  actorName: string;
  actorUserId: string;
}) {
  const note = String(input.formData.get("note") || "").trim() || "Seguimiento desde Inbox WhatsApp";
  const duePreset = String(input.formData.get("duePreset") || "").trim();
  const dueAt = dueAtFromInboxPreset(duePreset, String(input.formData.get("dueAt") || "").trim());
  const priority = readInboxFollowupPriority(String(input.formData.get("priority") || "normal"));
  const assignSelf = String(input.formData.get("assignSelf") || "") === "1";
  const localPhone =
    input.conversation.phone.startsWith("57") && input.conversation.phone.length === 12
      ? input.conversation.phone.slice(2)
      : input.conversation.phone;
  const phoneKey = normalizeCrmPhone(localPhone) || localPhone;
  const orders = await listOrders().catch(() => []);
  const latestOrder = recentOrdersForPhone(orders, input.conversation.phone).shown[0];
  const result = await createFollowup({
    phone: phoneKey,
    customerName: input.conversation.contactName || input.conversation.phone,
    orderNumber: latestOrder?.number || "",
    note,
    stage: input.conversation.pipelineStage,
    createdBy: input.actorName,
    dueAt,
    priority,
    assignedTo: assignSelf ? input.actorUserId : "",
  });
  return { result, duePreset };
}
