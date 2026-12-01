import type { FollowupChipSource } from "@/lib/crm-contacts-types";
import { normalizeCrmPhone, phonesMatchLast10 } from "@/lib/crm-contacts-phone";
import { compareOpenFollowupsByUrgency } from "@/lib/crm-contacts-chips-urgency-compare";

export { compareOpenFollowupsByUrgency } from "@/lib/crm-contacts-chips-urgency-compare";
export { chipFromFollowupTask } from "@/lib/crm-contacts-chips-urgency-chip";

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
