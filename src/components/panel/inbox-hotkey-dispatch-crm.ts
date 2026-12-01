import { startTransition } from "react";
import type { InboxHotkeyContext } from "@/components/panel/inbox-hotkey-dispatch-types";

/** Atajos CRM del Inbox (crear, avanzar, prioridad, snooze, resolver). */
export function dispatchInboxCrmHotkey(event: KeyboardEvent, ctx: InboxHotkeyContext, key: string): boolean {
  const { active, activeFollowup: followup } = ctx;
  if ((key === "n" || key === "t") && active?.id && !followup) { event.preventDefault(); if (key === "t") ctx.createCrmHoy(); else ctx.createCrmTomorrow(); return true; }
  if (!followup || !active?.id) return false;
  const run = (fn: () => void) => { event.preventDefault(); fn(); return true; };
  if (key === "s") return run(() => ctx.advanceActiveCrmStage());
  if (key === "p") return run(() => ctx.markActiveCrmHigh());
  if (key === "c") return run(() => ctx.snoozeActiveCrm("clear"));
  if (key === "h" || key === "d") {
    event.preventDefault();
    if (ctx.resolvingFollow) return true;
    const fd = new FormData(); fd.set("conversationId", active.id); fd.set("followupId", followup.id); fd.set("status", key === "d" ? "dismissed" : "done");
    startTransition(() => { ctx.resolveFollowAction(fd); }); return true;
  }
  return key === "m" || key === "t" ? run(() => ctx.snoozeActiveCrm(key === "t" ? "today" : "tomorrow")) : false;
}
