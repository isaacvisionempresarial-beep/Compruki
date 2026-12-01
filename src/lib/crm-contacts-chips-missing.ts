import type { PhoneFollowupChip } from "@/lib/crm-contacts-types";
import { normalizeCrmPhone } from "@/lib/crm-contacts-phone";
import { compareMissingChips } from "@/lib/crm-contacts-chips-missing-sort";

/**
 * Celulares con CRM abierto que no están en la lista actual del Inbox
 * (p. ej. cayeron fuera del top-80 por inactividad). Prioriza vencidos → hoy → alta.
 */
export function missingCrmPhonesNotInList(chipsByPhone: Record<string, PhoneFollowupChip>, presentPhones: Iterable<string>, limit = 40): string[] {
  const present = new Set<string>();
  for (const raw of presentPhones) {
    const key = normalizeCrmPhone(raw);
    if (key.length === 10) present.add(key);
  }
  const max = Math.max(0, limit);
  return Object.entries(chipsByPhone)
    .filter(([phone]) => phone.length === 10 && !present.has(phone))
    .sort(compareMissingChips)
    .slice(0, max)
    .map(([phone]) => phone);
}
