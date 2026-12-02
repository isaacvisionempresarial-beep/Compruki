import type { InboxFilterId } from "@/lib/inbox-shared-state";
export { sortConversationsByCrm } from "@/lib/inbox-shared-filters-sort";
export function isCrmNavFilter(filter: InboxFilterId) { return filter === "crm" || filter === "overdue" || filter === "crmhigh" || filter === "crmmine" || filter === "crmtoday"; }
/** Filtros que pack() hidrata desde DB; al cambiarlos hay que remount con ?f=. */
export function isPressureFilter(filter: InboxFilterId) { return filter === "mine" || filter === "unassigned" || filter === "unread" || filter === "awaiting" || filter === "urgent" || filter === "template" || filter === "bot"; }
