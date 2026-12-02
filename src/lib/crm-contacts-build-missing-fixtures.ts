import type { PhoneFollowupChip } from "@/lib/crm-contacts";

export const chip = (partial: Partial<PhoneFollowupChip> & Pick<PhoneFollowupChip, "id">): PhoneFollowupChip => ({
  id: partial.id, note: partial.note ?? "", stage: partial.stage ?? "nuevo", stageLabel: partial.stageLabel ?? "Lead",
  dueAt: partial.dueAt ?? null, dueLabel: partial.dueLabel ?? "", priority: partial.priority ?? "normal", assignedTo: partial.assignedTo ?? "",
  orderNumber: partial.orderNumber ?? "", overdue: Boolean(partial.overdue), dueToday: Boolean(partial.dueToday), high: Boolean(partial.high), openCount: partial.openCount ?? 1,
});
export const MISSING_CHIPS = {
  "3001112233": chip({ id: "a", dueToday: true, dueAt: "2026-11-29", dueLabel: "hoy" }),
  "3004445566": chip({ id: "b", overdue: true, dueAt: "2026-11-01", dueLabel: "vencido" }),
  "3007778899": chip({ id: "c", high: true, dueAt: "2026-12-01", dueLabel: "12/01" }),
  "3000000001": chip({ id: "d", dueAt: null }),
};
