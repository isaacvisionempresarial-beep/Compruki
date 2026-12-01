import { startTransition } from "react";
import type { InboxHotkeyContext } from "@/components/panel/inbox-hotkey-dispatch-types";

/** Atajos CRM del Inbox (crear, avanzar, prioridad, snooze, resolver). */
export function dispatchInboxCrmHotkey(event: KeyboardEvent, ctx: InboxHotkeyContext, key: string): boolean {
  if ((key === "n" || key === "t") && ctx.active?.id && !ctx.activeFollowup) {
    event.preventDefault();
    if (key === "t") ctx.createCrmHoy();
    else ctx.createCrmTomorrow();
    return true;
  }
  if (key === "s" && ctx.activeFollowup && ctx.active?.id) {
    event.preventDefault();
    ctx.advanceActiveCrmStage();
    return true;
  }
  if (key === "p" && ctx.activeFollowup && ctx.active?.id) {
    event.preventDefault();
    ctx.markActiveCrmHigh();
    return true;
  }
  if (key === "c" && ctx.activeFollowup && ctx.active?.id) {
    event.preventDefault();
    ctx.snoozeActiveCrm("clear");
    return true;
  }
  if ((key === "h" || key === "d" || key === "m" || key === "t") && ctx.activeFollowup && ctx.active?.id) {
    event.preventDefault();
    if (key === "h" || key === "d") {
      if (ctx.resolvingFollow) return true;
      const fd = new FormData();
      fd.set("conversationId", ctx.active.id);
      fd.set("followupId", ctx.activeFollowup.id);
      fd.set("status", key === "d" ? "dismissed" : "done");
      startTransition(() => {
        ctx.resolveFollowAction(fd);
      });
      return true;
    }
    ctx.snoozeActiveCrm(key === "t" ? "today" : "tomorrow");
    return true;
  }
  return false;
}
