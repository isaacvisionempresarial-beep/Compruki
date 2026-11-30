import type { ReactNode } from "react";
import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";
import {
  crmBtn as btn,
  crmBtnPrimary as btnPrimary,
} from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";
import { resolveFollowupAction, updateFollowupMetaAction } from "@/server/followup-actions";

export function PipelineCardActions({
  task,
  crmProReady,
  canOpenInbox,
  boardFilterField,
}: {
  task: FollowupTask;
  crmProReady: boolean;
  canOpenInbox: boolean;
  boardFilterField: ReactNode;
}) {
  return (
    <div className="mt-1 flex flex-wrap gap-1">
      {crmProReady && task.priority !== "high" ? (
        <form action={updateFollowupMetaAction}>
          {boardFilterField}
          <input type="hidden" name="id" value={task.id} />
          <input type="hidden" name="assignedTo" value={task.assignedTo} />
          <input type="hidden" name="dueAt" value={task.dueAt ? task.dueAt.slice(0, 10) : ""} />
          <input type="hidden" name="priority" value="high" />
          <button type="submit" className={btn} title="Marcar prioridad alta">
            Alta
          </button>
        </form>
      ) : null}
      <form action={resolveFollowupAction}>
        {boardFilterField}
        <input type="hidden" name="id" value={task.id} />
        <input type="hidden" name="status" value="done" />
        <button type="submit" className={btnPrimary}>
          Hecho
        </button>
      </form>
      <form action={resolveFollowupAction}>
        {boardFilterField}
        <input type="hidden" name="id" value={task.id} />
        <input type="hidden" name="status" value="dismissed" />
        <button type="submit" className={btn} aria-label="Descartar">
          ×
        </button>
      </form>
      {task.phone && canOpenInbox ? (
        <Link
          href={`/panel/inbox?phone=${encodeURIComponent(task.phone)}${
            task.customerName ? `&name=${encodeURIComponent(task.customerName)}` : ""
          }`}
          className={btn}
        >
          Inbox
        </Link>
      ) : null}
      {task.orderNumber ? (
        <Link href={orderFocusHref(task.orderNumber)} className={btn}>
          Pedido
        </Link>
      ) : null}
    </div>
  );
}