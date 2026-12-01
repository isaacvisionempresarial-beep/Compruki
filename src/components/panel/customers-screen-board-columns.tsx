"use client";

import { FOLLOWUP_OPEN_STAGES } from "@/lib/crm-pipeline";
import { CustomersScreenBoardColumn } from "@/components/panel/customers-screen-board-column";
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
          <CustomersScreenBoardColumn
            key={stage.id}
            stage={stage}
            byStage={byStage}
            pipelineReady={pipelineReady}
            crmProReady={crmProReady}
            assignees={assignees}
            assigneeLabel={assigneeLabel}
            canOpenInbox={canOpenInbox}
            boardFilter={boardFilter}
          />
        ))}
      </div>
    </div>
  );
}