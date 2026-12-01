"use client";

import { CustomersScreenBoardColumns } from "@/components/panel/customers-screen-board-columns";
import type { CustomersScreenBoardProps } from "@/components/panel/customers-screen-board-props";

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
}: CustomersScreenBoardProps) {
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
        <CustomersScreenBoardColumns
          byStage={byStage}
          pipelineReady={pipelineReady}
          crmProReady={crmProReady}
          assignees={assignees}
          assigneeLabel={assigneeLabel}
          canOpenInbox={canOpenInbox}
          boardFilter={boardFilter}
        />
      )}
    </section>
  );
}
