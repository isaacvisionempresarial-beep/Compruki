import {
  getInboxConversation,
  listInboxConversationsByPhones,
  mergeInboxConversationLists,
} from "@/server/whatsapp-inbox";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { missingCrmPhonesNotInList } from "@/lib/crm-contacts";

export async function mergePinnedAndActiveConversations(input: {
  tenantId: string;
  activeId: string | null;
  recent: InboxConversation[];
  pressureRows: InboxConversation[];
  chipsByPhone: Record<string, PhoneFollowupChip>;
}): Promise<InboxConversation[]> {
  const missingPhones = missingCrmPhonesNotInList(
    input.chipsByPhone,
    input.recent.map((item) => item.phone),
    80,
  );
  const pinned =
    missingPhones.length > 0
      ? await listInboxConversationsByPhones(input.tenantId, missingPhones).catch(() => [])
      : [];
  let conversations = mergeInboxConversationLists(
    mergeInboxConversationLists(input.recent, input.pressureRows),
    pinned,
  );
  if (input.activeId && !conversations.some((item) => item.id === input.activeId)) {
    const orphan = await getInboxConversation(input.tenantId, input.activeId).catch(() => null);
    if (orphan) conversations = mergeInboxConversationLists([orphan], conversations);
  }
  return conversations;
}
