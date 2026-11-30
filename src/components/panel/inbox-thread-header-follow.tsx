"use client";

import type { InboxThreadActionFn } from "@/components/panel/inbox-thread-shared";
import { cx } from "@/lib/cx";
import { inboxBtnDark as btnDark, inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxThreadHeaderFollow({
  active,
  followAction,
  following,
}: {
  active: InboxConversation;
  followAction: InboxThreadActionFn;
  following: boolean;
}) {
  return (
    <details className="rounded-[6px] border border-line/80 bg-subtle/40 px-1.5 py-1">
      <summary className="cursor-pointer text-[11px] font-semibold text-ink">
        + Seguimiento CRM
        <span className="ml-1 font-normal text-muted">(T = hoy · N = mañana)</span>
      </summary>
      <form action={followAction} className="mt-1 flex min-w-0 flex-wrap items-center gap-1">
        <input type="hidden" name="conversationId" value={active.id} />
        <input type="hidden" name="assignSelf" value="1" />
        <input
          name="note"
          placeholder="Nota…"
          aria-label="Nota para seguimiento"
          maxLength={400}
          className={cx(ctrl, "min-w-[8rem] flex-1")}
        />
        <select
          name="priority"
          defaultValue="normal"
          aria-label="Prioridad del seguimiento"
          title="Prioridad"
          disabled={following}
          className={cx(ctrl, "w-[5.2rem]")}
        >
          <option value="low">Baja</option>
          <option value="normal">Normal</option>
          <option value="high">Alta</option>
        </select>
        <input
          type="date"
          name="dueAt"
          aria-label="Vence"
          title="Fecha de vencimiento"
          disabled={following}
          className={cx(ctrl, "w-[8.2rem]")}
        />
        <button
          type="submit"
          disabled={following}
          className={btnDark}
          title="Crear seguimiento (te asigna a ti)"
        >
          {following ? "…" : "Crear"}
        </button>
      </form>
    </details>
  );
}