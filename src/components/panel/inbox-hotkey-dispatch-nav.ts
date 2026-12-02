import type { InboxHotkeyContext } from "@/components/panel/inbox-hotkey-dispatch-types";

/** Escape limpia búsqueda o aviso de llegada; devuelve true si lo manejó. */
export function dispatchInboxEscapeHotkey(event: KeyboardEvent, ctx: InboxHotkeyContext): boolean {
  if (event.key !== "Escape") return false;
  if (ctx.threadQuery.trim()) { event.preventDefault(); ctx.setThreadQuery(""); return true; }
  if (ctx.arrivalNotice) { event.preventDefault(); ctx.setArrivalNotice(null); return true; }
  return false;
}

/** Corchetes `[` y `]` abren la respuesta anterior o siguiente. */
export function dispatchInboxBracketHotkey(event: KeyboardEvent, ctx: InboxHotkeyContext) {
  const goNext = event.key === "]" || event.code === "BracketRight"; const goPrev = event.key === "[" || event.code === "BracketLeft";
  if (!goNext && !goPrev) return; if (!(goNext ? ctx.nextReply : ctx.prevReply)) return;
  event.preventDefault(); if (goNext) ctx.openNextReply(); else ctx.openPrevReply();
}
