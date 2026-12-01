import type { useInboxQueues } from "@/components/panel/use-inbox-queues";
import type { useInboxAssigneeName } from "@/components/panel/use-inbox-assignee-name";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

type Queues = ReturnType<typeof useInboxQueues>;
type AssigneeName = ReturnType<typeof useInboxAssigneeName>;

export function inboxScreenNavigationQueuesResult(
  router: AppRouterInstance,
  nowTick: number,
  queues: Queues,
  assigneeName: AssigneeName,
) {
  return {
    router,
    nowTick,
    unreadTotal: queues.unreadTotal,
    filterCounts: queues.filterCounts,
    crmQueue: queues.crmQueue,
    navIsCrm: queues.navIsCrm,
    replyFilter: queues.replyFilter,
    navQueue: queues.navQueue,
    nextReply: queues.nextReply,
    prevReply: queues.prevReply,
    replyQueueForUi: queues.replyQueueForUi,
    visible: queues.visible,
    assigneeName,
  };
}
