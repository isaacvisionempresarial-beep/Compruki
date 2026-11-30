import type { FollowupPriority } from "@/server/followups";

export function readInboxFollowupPriority(raw: string): FollowupPriority {
  if (raw === "low" || raw === "high") return raw;
  return "normal";
}

export function localDayIso(offsetDays = 0) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

export function dueAtFromInboxPreset(duePreset: string, dueAtRaw: string): string | null {
  return duePreset === "today"
    ? localDayIso(0)
    : duePreset === "tomorrow"
      ? localDayIso(1)
      : duePreset === "plus2"
        ? localDayIso(2)
        : duePreset === "plus7"
          ? localDayIso(7)
          : duePreset === "clear"
            ? null
            : dueAtRaw || null;
}