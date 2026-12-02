import type { FollowupTask } from "@/server/followups";

type Counts = { all: number; mine: number; overdue: number; today: number; high: number };

export function computeCrmBoardCounts( openTasks: FollowupTask[], actorUserId: string, today: string, boardBadges: Counts | null ): Counts {
  const local = {
    all: openTasks.length, mine: openTasks.filter((task) => task.assignedTo && task.assignedTo === actorUserId).length,
    overdue: openTasks.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today).length,
    today: openTasks.filter((task) => task.dueAt && task.dueAt.slice(0, 10) === today).length,
    high: openTasks.filter((task) => task.priority === "high").length,
  };
  if (!boardBadges) return local;
  return Object.fromEntries((Object.keys(local) as Array<keyof Counts>).map((key) => [key, Math.max(local[key], boardBadges[key])])) as Counts;
}
