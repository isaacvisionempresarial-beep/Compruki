export const inboxCtrl =
  "h-7 rounded-[6px] border border-line bg-canvas px-1.5 text-[11px] text-ink outline-none focus:border-ink";
export const inboxBtn =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] border border-line bg-card px-2 text-[11px] font-semibold text-ink hover:bg-subtle disabled:opacity-50";
export const inboxBtnDark =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] bg-ink px-2 text-[11px] font-semibold text-canvas disabled:opacity-50";
export const inboxBtnIconDark =
  "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-ink text-[12px] font-bold text-canvas disabled:opacity-50";

/** Quién envió un mensaje saliente (bot AG-11 vs asesor humano). */
export function outboundAuthor(createdBy: string): { kind: "bot" | "human" | "team"; label: string } {
  const raw = createdBy.trim();
  if (!raw) return { kind: "team", label: "Equipo" };
  if (/^bot\b/i.test(raw) || raw === "Bot Compruki") return { kind: "bot", label: "Bot" };
  const short = raw.includes("@") ? raw.split("@")[0]! : raw.split(/\s+/).filter(Boolean)[0]!;
  return { kind: "human", label: (short || raw).slice(0, 20) };
}