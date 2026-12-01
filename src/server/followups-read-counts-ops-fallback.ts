import type { FollowupTask, OpenFollowupOpsCounts } from "@/server/followups-core";
import { listOpenFollowups } from "@/server/followups-read-list";

export async function countOpenFollowupOpsFromList(
  today: string,
  actorUserId: string,
): Promise<OpenFollowupOpsCounts> {
  const rows = await listOpenFollowups(400).catch(() => [] as FollowupTask[]);
  return {
    open: rows.length,
    overdue: rows.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today).length,
    today: rows.filter((task) => task.dueAt && task.dueAt.slice(0, 10) === today).length,
    high: rows.filter((task) => task.priority === "high").length,
    mine: actorUserId ? rows.filter((task) => task.assignedTo === actorUserId).length : 0,
  };
}
