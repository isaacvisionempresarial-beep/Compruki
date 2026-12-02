import { createFollowup } from "@/server/followups";
import { readInboxFollowupForm } from "@/server/whatsapp-inbox-crm-actions-create-form";
import { followupPhoneContext } from "@/server/whatsapp-inbox-crm-actions-create-phone";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";
export async function createFollowupFromConversation(input: { conversation: InboxConversation; formData: FormData; actorName: string; actorUserId: string; }) {
  const { phone, contactName, pipelineStage } = input.conversation; const { note, duePreset, dueAt, priority, assignSelf } = readInboxFollowupForm(input.formData);
  const { phoneKey, orderNumber } = await followupPhoneContext(phone);
  const result = await createFollowup({
    phone: phoneKey, customerName: contactName || phone, orderNumber, note, stage: pipelineStage,
    createdBy: input.actorName, dueAt, priority, assignedTo: assignSelf ? input.actorUserId : "",
  });
  return { result, duePreset };
}
