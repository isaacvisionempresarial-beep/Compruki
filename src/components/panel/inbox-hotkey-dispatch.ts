import type { InboxHotkeyContext } from "@/components/panel/inbox-hotkey-dispatch-types";
import { hotkeyTargetIsField } from "@/components/panel/inbox-hotkey-dispatch-types";
import { dispatchInboxCrmHotkey } from "@/components/panel/inbox-hotkey-dispatch-crm";

export type { InboxHotkeyContext } from "@/components/panel/inbox-hotkey-dispatch-types";

/** Maneja un keydown del Inbox (CRM, cola y búsqueda). */
export function dispatchInboxHotkey(event: KeyboardEvent, ctx: InboxHotkeyContext) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === "Escape") {
    if (ctx.threadQuery.trim()) {
      event.preventDefault();
      ctx.setThreadQuery("");
      return;
    }
    if (ctx.arrivalNotice) {
      event.preventDefault();
      ctx.setArrivalNotice(null);
      return;
    }
  }
  if (hotkeyTargetIsField(event.target as HTMLElement | null)) return;

  const key = event.key.toLowerCase();
  if (dispatchInboxCrmHotkey(event, ctx, key)) return;

  const goNext = event.key === "]" || event.code === "BracketRight";
  const goPrev = event.key === "[" || event.code === "BracketLeft";
  if (!goNext && !goPrev) return;
  if (!(goNext ? ctx.nextReply : ctx.prevReply)) return;
  event.preventDefault();
  if (goNext) ctx.openNextReply();
  else ctx.openPrevReply();
}
