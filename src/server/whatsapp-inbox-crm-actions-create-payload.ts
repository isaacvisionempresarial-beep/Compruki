import { normalizeCrmPhone, recentOrdersForPhone } from "@/lib/crm-contacts";
import { createFollowup } from "@/server/followups";
import { listOrders } from "@/server/order-store";
import { readInboxFollowupForm } from "@/server/whatsapp-inbox-crm-actions-create-form";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";

export async function createFollowupFromConversation(input: {
  conversation: InboxConversation; formData: FormData; actorName: string; actorUserId: string;
}) {
  const { phone, contactName, pipelineStage } = input.conversation;
  const { note, duePreset, dueAt, priority, assignSelf } = readInboxFollowupForm(input.formData);
  const localPhone = phone.startsWith("57") && phone.length === 12 ? phone.slice(2) : phone;
  const phoneKey = normalizeCrmPhone(localPhone) || localPhone;
  const latestOrder = recentOrdersForPhone(await listOrders().catch(() => []), phone).shown[0];
  const result = await createFollowup({
    phone: phoneKey, customerName: contactName || phone, orderNumber: latestOrder?.number || "", note, stage: pipelineStage,
    createdBy: input.actorName, dueAt, priority, assignedTo: assignSelf ? input.actorUserId : "",
  });
  return { result, duePreset };
}
