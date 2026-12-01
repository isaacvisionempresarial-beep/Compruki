import type { useInboxScreenNavigationOpenArrival } from "@/components/panel/use-inbox-screen-navigation-open-arrival";
import type { useInboxScreenNavigationQueues } from "@/components/panel/use-inbox-screen-navigation-queues";

type NavigationQueues = ReturnType<typeof useInboxScreenNavigationQueues>;
type OpenArrival = ReturnType<typeof useInboxScreenNavigationOpenArrival>;

export function mergeInboxScreenNavigation(queues: NavigationQueues, openArrival: OpenArrival) {
  return {
    nowTick: queues.nowTick,
    unreadTotal: queues.unreadTotal,
    filterCounts: queues.filterCounts,
    crmQueue: queues.crmQueue,
    navIsCrm: queues.navIsCrm,
    replyFilter: queues.replyFilter,
    nextReply: queues.nextReply,
    prevReply: queues.prevReply,
    replyQueueForUi: queues.replyQueueForUi,
    visible: queues.visible,
    assigneeName: queues.assigneeName,
    ...openArrival,
  };
}