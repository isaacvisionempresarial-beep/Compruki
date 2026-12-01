"use client";

import { FOLLOWUP_OPEN_STAGES } from "@/lib/crm-pipeline";
import { PipelineCard } from "@/components/panel/customers-pipeline-card";
import type { CustomersScreenBoardProps } from "@/components/panel/customers-screen-board-props";

export function CustomersScreenBoardColumns({
  byStage,
  pipelineReady,
  crmProReady,
  assignees,
  assigneeLabel,
  canOpenInbox,
  boardFilter,
}: Omit<CustomersScreenBoardProps, "openTasks" | "filteredTasks">) {
  return (
    <div className="-mx-1 overflow-x-auto pb-1">
      <div className="flex min-w-max gap-1.5 px-1">
        {FOLLOWUP_OPEN_STAGES.map((stage) => (
          <div
            key={stage.id}
            className="elevate-1 flex w-[200px] shrink-0 flex-col rounded-[10px] border border-line bg-card"
          >
            <div className="border-b border-line px-2 py-1.5">
              <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
                {stage.label}
                <span className="ml-1 tabular-nums text-ink">{byStage[stage.id].length}</span>
              </p>
            </div>
            <ul className="max-h-[min(64vh,36rem)] space-y-1 overflow-y-auto p-1.5">
              {byStage[stage.id].length === 0 ? (
                <li className="px-1 py-2 text-[11px] text-muted">Vacío</li>
              ) : (
                byStage[stage.id].map((task) => (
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
        ))}
      </div>
    </div>
  );
}
