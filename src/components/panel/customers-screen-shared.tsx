import { formatDay } from "@/lib/format";
import type { FollowupTask } from "@/server/followups";

export type CrmAssignee = { userId: string; name: string };

export type BoardFilter = "all" | "mine" | "overdue" | "today" | "high";

export const crmCtrl =
  "h-7 w-full rounded-[6px] border border-line bg-canvas px-1.5 text-[11px] text-ink outline-none focus:border-ink";
export const crmBtn =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] border border-line bg-card px-2 text-[11px] font-semibold text-ink hover:bg-subtle disabled:opacity-50";
export const crmBtnPrimary =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] bg-primary px-2 text-[11px] font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-50";

export function dueLabel(dueAt: string | null) {
  if (!dueAt) return null;
  const day = dueAt.slice(0, 10);
  const overdue = day < new Date().toISOString().slice(0, 10);
  return { day: formatDay(day), overdue };
}

export function priorityDot(priority: FollowupTask["priority"]) {
  if (priority === "high") return "bg-danger";
  if (priority === "low") return "bg-muted";
  return "bg-accent";
}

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
