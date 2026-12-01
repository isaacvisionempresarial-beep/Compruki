import type { ReactNode } from "react";
import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";
import { crmBtn as btn } from "@/components/panel/customers-screen-shared";
import { PipelineCardActionForms } from "@/components/panel/customers-pipeline-card-actions-forms";
import type { FollowupTask } from "@/server/followups";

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
      <PipelineCardActionForms task={task} crmProReady={crmProReady} boardFilterField={boardFilterField} />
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
