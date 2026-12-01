import {
  indexOpenFollowupChipsByPhone,
  type PhoneFollowupChip,
} from "@/lib/crm-contacts";
import { listOpenFollowups } from "@/server/followups";
import {
  listInboxConversations,
  listInboxConversationsForPressure,
  type InboxPressureFilter,
} from "@/server/whatsapp-inbox";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";
import { crmByIdFromConversations } from "@/server/whatsapp-inbox-pack-core-pack-load-crm";
import { mergePinnedAndActiveConversations } from "@/server/whatsapp-inbox-pack-core-pack-load-merge";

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
  const conversations = await mergePinnedAndActiveConversations({
    tenantId,
    activeId,
    recent: recentConversations,
    pressureRows,
    chipsByPhone,
  });
  return {
    conversations,
    followups,
    crmById: crmByIdFromConversations(conversations, chipsByPhone),
  };
}
