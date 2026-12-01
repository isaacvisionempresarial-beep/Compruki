import type { PhoneFollowupChip } from "@/lib/crm-contacts";

export function tallyCrmChipCounts(
  chip: PhoneFollowupChip | undefined,
  actorUserId: string,
) {
  if (!chip) {
    return { crm: 0, overdue: 0, crmhigh: 0, crmmine: 0, crmtoday: 0 };
  }
  return {
    crm: 1,
    overdue: chip.overdue ? 1 : 0,
    crmhigh: chip.high ? 1 : 0,
    crmmine: chip.assignedTo === actorUserId ? 1 : 0,
    crmtoday: chip.dueToday ? 1 : 0,
  };
}
