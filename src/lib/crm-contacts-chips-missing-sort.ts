import type { PhoneFollowupChip } from "@/lib/crm-contacts-types";

function pinRankForCrmChip(chip: PhoneFollowupChip) {
  if (chip.overdue) return 0;
  if (chip.dueToday) return 1;
  if (chip.high) return 2;
  if (chip.dueAt) return 3;
  return 4;
}

export function compareMissingChips([phoneA, a]: [string, PhoneFollowupChip], [phoneB, b]: [string, PhoneFollowupChip]) {
  const rank = pinRankForCrmChip(a) - pinRankForCrmChip(b);
  if (rank !== 0) return rank;
  const due = (a.dueAt || "9999-99-99").localeCompare(b.dueAt || "9999-99-99");
  if (due !== 0) return due;
  return phoneA.localeCompare(phoneB);
}