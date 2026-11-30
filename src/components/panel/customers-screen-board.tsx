"use client";

import { FOLLOWUP_OPEN_STAGES, type FollowupStageId } from "@/lib/crm-pipeline";
import { PipelineCard } from "@/components/panel/customers-pipeline-card";
import type { BoardFilter, CrmAssignee } from "@/components/panel/customers-screen-shared";
import type { FollowupTask } from "@/server/followups";

export function CustomersScreenBoard({
  openTasks,
  filteredTasks,
  byStage,
  pipelineReady,
  crmProReady,
  assignees,
  assigneeLabel,
  canOpenInbox,
  boardFilter,
}: {
  openTasks: FollowupTask[];
  filteredTasks: FollowupTask[];
  byStage: Record<FollowupStageId, FollowupTask[]>;
  pipelineReady: boolean;
  crmProReady: boolean;
  assignees: CrmAssignee[];
  assigneeLabel: (userId: string) => string;
  canOpenInbox: boolean;
  boardFilter: BoardFilter;
}) {
  return (
    <section className="mt-3" aria-labelledby="pipeline">
      <h2 id="pipeline" className="sr-only">
        Tablero de seguimientos
      </h2>

      {openTasks.length === 0 ? (
        <div className="elevate-1 rounded-[10px] border border-line bg-card px-3 py-2">
          <p className="text-[11px] text-muted">Sin abiertos. Escribe por WhatsApp o crea uno abajo.</p>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="elevate-1 rounded-[10px] border border-line bg-card px-3 py-2">
          <p className="text-[11px] text-muted">Nada en este filtro.</p>
        </div>
      ) : (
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
      )}
    </section>
  );
}