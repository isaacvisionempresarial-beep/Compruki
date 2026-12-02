import { dayAfter, type OpenFollowupOpsCounts } from "@/server/followups-core";
import { countOpenFollowupOpsFromList } from "@/server/followups-read-counts-ops-fallback";
import { anyMissingCrmProColumn } from "@/server/followups-read-counts-ops-pro-check";
import { queryOpenFollowupOpsRows } from "@/server/followups-read-counts-ops-query";
export async function countOpenFollowupOps(actorUserId = ""): Promise<OpenFollowupOpsCounts> {
  const today = new Date().toISOString().slice(0, 10), tomorrow = dayAfter(today);
  try {
    const rows = await queryOpenFollowupOpsRows(today, tomorrow, actorUserId), [open, overdue, dueToday, high, mine] = rows;
    if (rows.every((row) => !row.error)) return { open: open.count ?? 0, overdue: overdue.count ?? 0, today: dueToday.count ?? 0, high: high.count ?? 0, mine: mine.count ?? 0 };
    if (anyMissingCrmProColumn(rows)) return countOpenFollowupOpsFromList(today, actorUserId);
  } catch { /* empty abajo */ }
  return { open: 0, overdue: 0, today: 0, high: 0, mine: 0 };
}
