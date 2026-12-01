import type { Period } from "@/lib/demo-data";

export function dateInSpan(iso: string, span: Period, today: string) {
  const todayMs = Date.parse(`${today}T00:00:00-05:00`);
  const ms = Date.parse(`${iso.slice(0, 10)}T00:00:00-05:00`);
  if (Number.isNaN(todayMs) || Number.isNaN(ms)) return false;
  const days = Math.round((todayMs - ms) / 86_400_000);
  const maxDays = span === "hoy" ? 0 : span === "7d" ? 6 : 29;
  return days >= 0 && days <= maxDays;
}
