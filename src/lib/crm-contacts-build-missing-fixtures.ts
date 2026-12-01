import type { PhoneFollowupChip } from "@/lib/crm-contacts";

export const chip = (partial: Partial<PhoneFollowupChip> & Pick<PhoneFollowupChip, "id">): PhoneFollowupChip => ({
  id: partial.id,
  note: partial.note ?? "",
  stage: partial.stage ?? "nuevo",
  stageLabel: partial.stageLabel ?? "Lead",
  dueAt: partial.dueAt ?? null,
  dueLabel: partial.dueLabel ?? "",
  priority: partial.priority ?? "normal",
  assignedTo: partial.assignedTo ?? "",
  orderNumber: partial.orderNumber ?? "",
  overdue: Boolean(partial.overdue),
  dueToday: Boolean(partial.dueToday),
  high: Boolean(partial.high),
  openCount: partial.openCount ?? 1,
});