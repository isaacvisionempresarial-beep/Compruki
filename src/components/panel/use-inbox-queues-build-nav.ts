"use client";

import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { useInboxQueuesBuildNavCrm } from "@/components/panel/use-inbox-queues-build-nav-crm";
import { useInboxQueuesBuildNavPick } from "@/components/panel/use-inbox-queues-build-nav-pick";

export function useInboxQueuesBuildNav({
  conversations,
  crmById,
  actorUserId,
  filter,
  activeId,
  awaitingQueue,
  urgentQueue,
  templateQueue,
}: {
  conversations: InboxConversation[];
  crmById: Record<string, PhoneFollowupChip>;
  actorUserId: string;
  filter: FilterId;
  activeId: string | null;
  awaitingQueue: InboxConversation[];
  urgentQueue: InboxConversation[];
  templateQueue: InboxConversation[];
}) {
  const { crmQueue, overdueQueue, crmHighQueue, crmMineQueue, crmTodayQueue } = useInboxQueuesBuildNavCrm({
    conversations,
    crmById,
    actorUserId,
  });
  const { navIsCrm, replyFilter, navQueue, nextReply, prevReply } = useInboxQueuesBuildNavPick({
    filter,
    activeId,
    awaitingQueue,
    urgentQueue,
    templateQueue,
    crmQueue,
    overdueQueue,
    crmHighQueue,
    crmMineQueue,
    crmTodayQueue,
  });

  return {
    crmQueue,
    overdueQueue,
    crmHighQueue,
    crmMineQueue,
    crmTodayQueue,
    navIsCrm,
    replyFilter,
    navQueue,
    nextReply,
    prevReply,
  };
}
