import { PipelineCard } from "@/components/panel/customers-pipeline-card";
import type { CustomersScreenBoardProps } from "@/components/panel/customers-screen-board-props";
import type { FollowupStageDef } from "@/lib/crm-pipeline";

type Props = Pick<
  CustomersScreenBoardProps,
  "byStage" | "pipelineReady" | "crmProReady" | "assignees" | "assigneeLabel" | "canOpenInbox" | "boardFilter"
> & { stage: FollowupStageDef };

/** Alto visible ≈ 3 tarjetas compactas; si hay más, scroll dentro de la columna. */
const COLUMN_LIST_HEIGHT =
  "max-h-[min(88vh,calc(3*14rem+1.25rem))] min-h-0 space-y-1 overflow-y-auto overscroll-contain p-1";

export function CustomersScreenBoardColumn({
  stage, byStage, pipelineReady, crmProReady, assignees, assigneeLabel, canOpenInbox, boardFilter,
}: Props) {
  const tasks = byStage[stage.id];
  const many = tasks.length > 3;
  return (
    <div className="elevate-1 flex w-[210px] shrink-0 flex-col rounded-[10px] border border-line bg-card">
      <div className="border-b border-line px-2 py-1">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
          {stage.label}
          <span className="ml-1 tabular-nums text-ink">{tasks.length}</span>
        </p>
      </div>
      <ul className={`${COLUMN_LIST_HEIGHT}${many ? " min-h-[calc(3*13.5rem)]" : ""}`}>
        {tasks.length === 0 ? (
          <li className="px-1 py-2 text-[11px] text-muted">Vacío</li>
        ) : (
          tasks.map((task) => (
            <PipelineCard
              key={task.id}
              task={task}
              pipelineReady={pipelineReady}
              crmProReady={crmProReady}
              assignees={assignees}
              assigneeLabel={assigneeLabel(task.assignedTo)}
              canOpenInbox={canOpenInbox}
              boardFilter={boardFilter}
            />
          ))
        )}
      </ul>
    </div>
  );
}
