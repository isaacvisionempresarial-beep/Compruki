import type { InboxPressureFilter } from "@/server/whatsapp-inbox";

export const PRESSURE_FILTERS = new Set<string>([
  "mine",
  "unassigned",
  "unread",
  "awaiting",
  "urgent",
  "template",
  "bot",
]);

export function readPressureFilter(raw: string): InboxPressureFilter | null {
  const filterRaw = raw.trim().toLowerCase();
  return PRESSURE_FILTERS.has(filterRaw) ? (filterRaw as InboxPressureFilter) : null;
}