"use client";

import { useMemo } from "react";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { buildCrmNavQueues } from "@/lib/inbox-queues";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function useInboxQueuesBuildNavCrm({
  conversations,
  crmById,
  actorUserId,
}: {
  conversations: InboxConversation[];
  crmById: Record<string, PhoneFollowupChip>;
  actorUserId: string;
}) {
  return useMemo(
    () => buildCrmNavQueues(conversations, crmById, actorUserId),
    [conversations, crmById, actorUserId],
  );
}
