import type { FollowupPriority } from "@/server/followups";

export function readInboxFollowupPriority(raw: string): FollowupPriority {
  return raw === "low" || raw === "high" ? raw : "normal";
}

export function localDayIso(offsetDays = 0) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

const DUE_PRESET_DAYS = new Map([["today", 0], ["tomorrow", 1], ["plus2", 2], ["plus7", 7]]);

export function dueAtFromInboxPreset(duePreset: string, dueAtRaw: string): string | null {
  const days = DUE_PRESET_DAYS.get(duePreset);
  if (days !== undefined) return localDayIso(days);
  return duePreset === "clear" ? null : dueAtRaw || null;
}
