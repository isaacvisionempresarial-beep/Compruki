"use client";

import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxThreadHeaderFollowProps } from "@/components/panel/inbox-thread-header-follow-props";

export function InboxThreadHeaderFollowFormFields({ active, following }: Pick<InboxThreadHeaderFollowProps, "active" | "following">) {
  return (
    <>
      <input type="hidden" name="conversationId" value={active.id} /><input type="hidden" name="assignSelf" value="1" />
      <input name="note" placeholder="Nota…" aria-label="Nota para seguimiento" maxLength={400} className={cx(ctrl, "min-w-[8rem] flex-1")} />
      <select name="priority" defaultValue="normal" aria-label="Prioridad del seguimiento" title="Prioridad" disabled={following} className={cx(ctrl, "w-[5.2rem]")}><option value="low">Baja</option><option value="normal">Normal</option><option value="high">Alta</option></select>
      <input type="date" name="dueAt" aria-label="Vence" title="Fecha de vencimiento" disabled={following} className={cx(ctrl, "w-[8.2rem]")} />
    </>
  );
}
