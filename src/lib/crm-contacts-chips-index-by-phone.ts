import type { FollowupChipSource, PhoneFollowupChip } from "@/lib/crm-contacts-types";
import { normalizeCrmPhone } from "@/lib/crm-contacts-phone";
import { openFollowupChipForPhone } from "@/lib/crm-contacts-chips-phone";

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