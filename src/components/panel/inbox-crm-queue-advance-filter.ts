import {
  sortConversationsByCrm,
  type InboxFilterId as FilterId,
} from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export function filterCrmAdvanceQueue(
  state: InboxActionState,
  prefer: FilterId,
  actorUserId: string,
) {
  let queue = sortConversationsByCrm(state.conversations, state.crmById);
  if (prefer === "overdue") {
    queue = queue.filter((row) => Boolean(state.crmById[row.id]?.overdue));
  } else if (prefer === "crmhigh") {
    queue = queue.filter((row) => Boolean(state.crmById[row.id]?.high));
  } else if (prefer === "crmmine") {
    queue = queue.filter((row) => state.crmById[row.id]?.assignedTo === actorUserId);
  } else if (prefer === "crmtoday") {
    queue = queue.filter((row) => Boolean(state.crmById[row.id]?.dueToday));
  }
  return queue;
}
