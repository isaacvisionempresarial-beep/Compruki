import { startTransition } from "react";
import type { InboxHotkeyContext } from "@/components/panel/inbox-hotkey-dispatch-types";

/** Resuelve (hecho/descartado) el seguimiento CRM activo desde un atajo del Inbox. */
export function resolveInboxHotkeyFollowup(ctx: InboxHotkeyContext, conversationId: string, followupId: string, key: string): void {
  if (ctx.resolvingFollow) return;
  const fd = new FormData(); fd.set("conversationId", conversationId); fd.set("followupId", followupId); fd.set("status", key === "d" ? "dismissed" : "done");
  startTransition(() => { ctx.resolveFollowAction(fd); });
}
