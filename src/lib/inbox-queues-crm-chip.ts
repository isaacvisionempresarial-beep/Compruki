import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxFilterId } from "@/lib/inbox-shared";

export function chipMatchesCrmFilter(
  chip: PhoneFollowupChip | undefined,
  prefer: InboxFilterId,
  userId: string,
) {
  if (!chip) return false;
  if (prefer === "overdue") return Boolean(chip.overdue);
  if (prefer === "crmhigh") return Boolean(chip.high);
  if (prefer === "crmmine") return chip.assignedTo === userId;
  if (prefer === "crmtoday") return Boolean(chip.dueToday);
  return true;
}