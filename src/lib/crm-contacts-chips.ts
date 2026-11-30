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

function chipFromFollowupTask(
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

function rankOpenFollowupsForPhone(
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

/** Seguimientos abiertos del celular, urgentes primero (tope opcional). */
export function openFollowupChipsForPhone(
  tasks: FollowupChipSource[],
  phone: string,
  today = new Date().toISOString().slice(0, 10),
  limit = 8,
): PhoneFollowupChip[] {
  const ranked = rankOpenFollowupsForPhone(tasks, phone, today);
  if (!ranked.length) return [];
  const openCount = ranked.length;
  const max = Math.max(1, limit);
  return ranked.slice(0, max).map((task) => chipFromFollowupTask(task, openCount, today));
}

/** Seguimiento abierto más urgente del celular (vencido → alta → fecha). */
export function openFollowupChipForPhone(
  tasks: FollowupChipSource[],
  phone: string,
  today = new Date().toISOString().slice(0, 10),
): PhoneFollowupChip | null {
  return openFollowupChipsForPhone(tasks, phone, today, 1)[0] ?? null;
}

/** Índice teléfono (10 dígitos) → chip del seguimiento abierto más urgente. */
export function indexOpenFollowupChipsByPhone(
  tasks: FollowupChipSource[],
  today = new Date().toISOString().slice(0, 10),
): Record<string, PhoneFollowupChip> {
  const phones = new Set<string>();
  for (const task of tasks) {
    if (task.status !== "open") continue;
    const key = normalizeCrmPhone(task.phone);
    if (key.length === 10) phones.add(key);
  }
  const out: Record<string, PhoneFollowupChip> = {};
  for (const phone of phones) {
    const chip = openFollowupChipForPhone(tasks, phone, today);
    if (chip) out[phone] = chip;
  }
  return out;
}

function pinRankForCrmChip(chip: PhoneFollowupChip) {
  if (chip.overdue) return 0;
  if (chip.dueToday) return 1;
  if (chip.high) return 2;
  if (chip.dueAt) return 3;
  return 4;
}

/**
 * Celulares con CRM abierto que no están en la lista actual del Inbox
 * (p. ej. cayeron fuera del top-80 por inactividad). Prioriza vencidos → hoy → alta.
 */
export function missingCrmPhonesNotInList(
  chipsByPhone: Record<string, PhoneFollowupChip>,
  presentPhones: Iterable<string>,
  limit = 40,
): string[] {
  const present = new Set<string>();
  for (const raw of presentPhones) {
    const key = normalizeCrmPhone(raw);
    if (key.length === 10) present.add(key);
  }
  const max = Math.max(0, limit);
  return Object.entries(chipsByPhone)
    .filter(([phone]) => phone.length === 10 && !present.has(phone))
    .sort(([phoneA, a], [phoneB, b]) => {
      const rank = pinRankForCrmChip(a) - pinRankForCrmChip(b);
      if (rank !== 0) return rank;
      const due = (a.dueAt || "9999-99-99").localeCompare(b.dueAt || "9999-99-99");
      if (due !== 0) return due;
      return phoneA.localeCompare(phoneB);
    })
    .slice(0, max)
    .map(([phone]) => phone);
}