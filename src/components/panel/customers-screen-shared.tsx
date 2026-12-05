import { formatDay } from "@/lib/format";
import type { FollowupTask } from "@/server/followups";
export type CrmAssignee = { userId: string; name: string };
export type BoardFilter = "all" | "mine" | "overdue" | "today" | "high";
export const crmCtrl =
  "h-6 w-full min-w-0 rounded-[5px] border border-line bg-canvas px-1 text-[10px] text-ink outline-none focus:border-ink";
export const crmBtn =
  "inline-flex h-6 shrink-0 items-center justify-center rounded-[5px] border border-line bg-card px-1.5 text-[10px] font-semibold text-ink hover:bg-subtle disabled:opacity-50";
export const crmBtnPrimary =
  "inline-flex h-6 shrink-0 items-center justify-center rounded-[5px] bg-primary px-1.5 text-[10px] font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-50";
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
export { computeCrmBoardCounts } from "@/components/panel/customers-screen-shared-counts";
