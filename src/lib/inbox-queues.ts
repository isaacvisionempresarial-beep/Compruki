/** Colas y filtros del Inbox (sin UI). */

export type { InboxFilterBadgeCountsLike } from "@/lib/inbox-queues-types";

export { chipMatchesCrmFilter } from "@/lib/inbox-queues-crm-chip";

export { computeInboxFilterCounts } from "@/lib/inbox-queues-counts";

export {
  buildAwaitingQueue,
  buildCrmNavQueues,
  buildTemplateQueue,
  buildUrgentQueue,
} from "@/lib/inbox-queues-build";

export { pickAdjacentInQueue, pickNavQueue } from "@/lib/inbox-queues-nav";

export { filterVisibleConversations } from "@/lib/inbox-queues-filter";