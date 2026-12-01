import {
  followupStageLabel,
  normalizeFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import type { FollowupChipSource, PhoneFollowupChip } from "@/lib/crm-contacts-types";
import { normalizeCrmPhone, phonesMatchLast10 } from "@/lib/crm-contacts-phone";

function followupDueLabel(dueAt: string | null, today: string, overdue: boolean) {
  if (!dueAt) return "";
  const day = dueAt.slice(0, 10);
  if (overdue) return "vencido";
  if (day === today) return "hoy";
  return day.slice(5).replace("-", "/");
}

export function chipFromFollowupTask(
  task: FollowupChipSource,
  openCount: number,
  today: string,
): PhoneFollowupChip {
  const dueDay = task.dueAt?.slice(0, 10) || "";
  const overdue = Boolean(dueDay && dueDay < today);
  const stage = normalizeFollowupStage(task.stage) as FollowupStageId;
  const note = task.note.trim().replace(/\s+/g, " ").slice(0, 400);
  const priority =
    task.priority === "high" ? "high" : task.priority === "low" ? "low" : "normal";
  return {
    id: task.id,
    note,
    stage,
    stageLabel: followupStageLabel(stage),
    dueAt: dueDay || null,
    dueLabel: followupDueLabel(task.dueAt, today, overdue),
    priority,
    assignedTo: typeof task.assignedTo === "string" ? task.assignedTo.trim() : "",
    orderNumber: typeof task.orderNumber === "string" ? task.orderNumber.trim() : "",
    overdue,
    dueToday: Boolean(dueDay && dueDay === today),
    high: priority === "high",
    openCount,
  };
}

export function rankOpenFollowupsForPhone(
  tasks: FollowupChipSource[],
  phone: string,
  today: string,
): FollowupChipSource[] {
  if (normalizeCrmPhone(phone).length !== 10) return [];
  const open = tasks.filter(
    (task) => task.status === "open" && phonesMatchLast10(task.phone, phone),
  );
  return [...open].sort((a, b) => compareOpenFollowupsByUrgency(a, b, today));
}

/** Orden operativo: vencido → hoy → alta → fecha cercana → más reciente. */
export function compareOpenFollowupsByUrgency(
  a: { dueAt: string | null; priority: string; createdAt: string },
  b: { dueAt: string | null; priority: string; createdAt: string },
  today = new Date().toISOString().slice(0, 10),
) {
  const aDue = a.dueAt?.slice(0, 10) || "";
  const bDue = b.dueAt?.slice(0, 10) || "";
  const aOver = Boolean(aDue && aDue < today);
  const bOver = Boolean(bDue && bDue < today);
  if (aOver !== bOver) return aOver ? -1 : 1;
  const aToday = aDue === today;
  const bToday = bDue === today;
  if (aToday !== bToday) return aToday ? -1 : 1;
  const aHigh = a.priority === "high";
  const bHigh = b.priority === "high";
  if (aHigh !== bHigh) return aHigh ? -1 : 1;
  if (aDue !== bDue) {
    if (!aDue) return 1;
    if (!bDue) return -1;
    return aDue.localeCompare(bDue);
  }
  return b.createdAt.localeCompare(a.createdAt);
}