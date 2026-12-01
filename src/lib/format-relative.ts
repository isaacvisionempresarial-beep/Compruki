import { MONTHS } from "@/lib/format-months";

/** Relativo corto para listas (es): "ahora", "5m", "2h", "3d", "12 nov". */
export function formatRelativeShort(iso: string, now = Date.now()) {
  const at = new Date(iso).getTime();
  if (!Number.isFinite(at)) return "";
  const deltaSec = Math.round((now - at) / 1000);
  if (deltaSec < 45) return "ahora";
  if (deltaSec < 3600) return `${Math.max(1, Math.round(deltaSec / 60))}m`;
  if (deltaSec < 86_400) return `${Math.max(1, Math.round(deltaSec / 3600))}h`;
  if (deltaSec < 86_400 * 7) return `${Math.max(1, Math.round(deltaSec / 86_400))}d`;
  const day = new Date(at);
  return `${day.getDate()} ${MONTHS[day.getMonth()]}`;
}
