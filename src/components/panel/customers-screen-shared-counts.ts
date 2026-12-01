import type { FollowupTask } from "@/server/followups";

export function computeCrmBoardCounts(
  openTasks: FollowupTask[],
  actorUserId: string,
  today: string,
  boardBadges: {
    all: number;
    mine: number;
    overdue: number;
    today: number;
    high: number;
  } | null,
) {
  const local = {
    all: openTasks.length,
    mine: openTasks.filter((task) => task.assignedTo && task.assignedTo === actorUserId).length,
    overdue: openTasks.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today).length,
    today: openTasks.filter((task) => task.dueAt && task.dueAt.slice(0, 10) === today).length,
    high: openTasks.filter((task) => task.priority === "high").length,
  };
  if (!boardBadges) return local;
  return {
    all: Math.max(local.all, boardBadges.all),
    mine: Math.max(local.mine, boardBadges.mine),
    overdue: Math.max(local.overdue, boardBadges.overdue),
    today: Math.max(local.today, boardBadges.today),
    high: Math.max(local.high, boardBadges.high),
  };
}
