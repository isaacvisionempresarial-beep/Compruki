import { dueLabel, priorityDot } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";

export function PipelineCardSummary({ task, assigneeLabel }: { task: FollowupTask; assigneeLabel: string }) {
  const due = dueLabel(task.dueAt);
  return (
    <div className="flex items-start gap-1">
      <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${priorityDot(task.priority)}`} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[11px] font-semibold leading-tight text-ink">
          {task.customerName || "Sin nombre"}
          {task.orderNumber ? <span className="font-normal text-muted"> · {task.orderNumber}</span> : null}
        </p>
        <p className="mt-0.5 truncate text-[10px] leading-tight text-muted">{task.note || "—"}</p>
        <p className="mt-0.5 truncate text-[9px] leading-tight text-muted">
          {assigneeLabel}
          {due ? <span className={due.overdue ? " font-semibold text-danger" : ""}>{` · ${due.day}`}</span> : null}
        </p>
      </div>
    </div>
  );
}
