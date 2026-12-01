import {
  indexOpenFollowupChipsByPhone,
  missingCrmPhonesNotInList,
  normalizeCrmPhone,
  type PhoneFollowupChip,
} from "@/lib/crm-contacts";
import { listOpenFollowups } from "@/server/followups";
import {
  getInboxConversation,
  listInboxConversations,
  listInboxConversationsByPhones,
  listInboxConversationsForPressure,
  mergeInboxConversationLists,
  type InboxPressureFilter,
} from "@/server/whatsapp-inbox";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";

export async function loadPackConversations(
  tenantId: string,
  activeId: string | null,
  opts?: { pressureFilter?: InboxPressureFilter | null; actorUserId?: string },
): Promise<{
  conversations: InboxConversation[];
  followups: Awaited<ReturnType<typeof listOpenFollowups>>;
  crmById: Record<string, PhoneFollowupChip>;
}> {
  const pressureFilter = opts?.pressureFilter ?? null;
  const actorUserId = opts?.actorUserId ?? "";
  const [recentConversations, followups, pressureRows] = await Promise.all([
    listInboxConversations(tenantId),
    listOpenFollowups(400).catch(() => []),
    pressureFilter
      ? listInboxConversationsForPressure(tenantId, pressureFilter, actorUserId, 80).catch(() => [])
      : Promise.resolve([] as InboxConversation[]),
  ]);
  const chipsByPhone = indexOpenFollowupChipsByPhone(followups);
  const missingPhones = missingCrmPhonesNotInList(
    chipsByPhone,
    recentConversations.map((item) => item.phone),
    80,
  );
  const pinnedConversations =
    missingPhones.length > 0
      ? await listInboxConversationsByPhones(tenantId, missingPhones).catch(() => [])
      : [];
  let conversations = mergeInboxConversationLists(
    mergeInboxConversationLists(recentConversations, pressureRows),
    pinnedConversations,
  );
  if (activeId && !conversations.some((item) => item.id === activeId)) {
    const orphan = await getInboxConversation(tenantId, activeId).catch(() => null);
    if (orphan) conversations = mergeInboxConversationLists([orphan], conversations);
  }
  const crmById: Record<string, PhoneFollowupChip> = {};
  for (const item of conversations) {
    const chip = chipsByPhone[normalizeCrmPhone(item.phone)];
    if (chip) crmById[item.id] = chip;
  }
  return { conversations, followups, crmById };
}
