export type ConvRow = {
  id: unknown; contact_name?: unknown; last_message_at?: unknown; bot_mode?: unknown; human_took_over_at?: unknown;
};

/** Horas que quedan de ventana de 24 h; null si el chat no entra al reenganche. */
export function reengageHoursLeft(row: ConvRow, urgentMs: number, windowMs: number, now: number): number | null {
  if (row.human_took_over_at || row.bot_mode === "human") return null;
  const at = new Date(String(row.last_message_at ?? "")).getTime();
  if (!Number.isFinite(at)) return null;
  const left = at + windowMs - now;
  if (left <= 0 || left > urgentMs) return null;
  return Math.max(1, Math.round(left / 3_600_000));
}
