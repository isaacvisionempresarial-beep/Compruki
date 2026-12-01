import type { FollowupChipSource, PhoneFollowupChip } from "@/lib/crm-contacts-types";
import { normalizeCrmPhone } from "@/lib/crm-contacts-phone";
import {
  chipFromFollowupTask,
  rankOpenFollowupsForPhone,
} from "@/lib/crm-contacts-chips-urgency";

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