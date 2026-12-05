import type { ReactNode } from "react";
import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";
import { crmBtn as btn } from "@/components/panel/customers-screen-shared";
import { PipelineCardActionForms } from "@/components/panel/customers-pipeline-card-actions-forms";
import { PipelineCardNotes } from "@/components/panel/customers-pipeline-card-notes";
import type { FollowupTask } from "@/server/followups";

export function PipelineCardActions({
  task, crmProReady, canOpenInbox, boardFilterField,
}: {
  task: FollowupTask;
  crmProReady: boolean;
  canOpenInbox: boolean;
  boardFilterField: ReactNode;
}) {
  const inboxHref = `/panel/inbox?phone=${encodeURIComponent(task.phone ?? "")}${task.customerName ? `&name=${encodeURIComponent(task.customerName)}` : ""}`;
  return (
    <div className="mt-1 space-y-1">
      <div className="flex flex-wrap items-center gap-0.5">
        <PipelineCardActionForms task={task} crmProReady={crmProReady} boardFilterField={boardFilterField} />
        {task.phone && canOpenInbox ? (
          <Link href={inboxHref} className={btn} title="Abrir Inbox">WA</Link>
        ) : null}
        {task.orderNumber ? (
          <Link href={orderFocusHref(task.orderNumber)} className={btn} title={`Pedido ${task.orderNumber}`}>Ped</Link>
        ) : null}
      </div>
      <PipelineCardNotes task={task} boardFilterField={boardFilterField} />
    </div>
  );
}
