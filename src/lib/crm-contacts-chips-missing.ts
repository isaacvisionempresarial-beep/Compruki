import type { PhoneFollowupChip } from "@/lib/crm-contacts-types";
import { normalizeCrmPhone } from "@/lib/crm-contacts-phone";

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