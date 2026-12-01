import {
  followupStageLabel,
  normalizeFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import type { FollowupChipSource, PhoneFollowupChip } from "@/lib/crm-contacts-types";
import { normalizeCrmPhone, phonesMatchLast10 } from "@/lib/crm-contacts-phone";
import { compareOpenFollowupsByUrgency } from "@/lib/crm-contacts-chips-urgency-compare";

export { compareOpenFollowupsByUrgency } from "@/lib/crm-contacts-chips-urgency-compare";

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
