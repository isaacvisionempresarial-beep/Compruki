"use client";

import { CustomersScreenBoard } from "@/components/panel/customers-screen-board";
import { CustomersScreenBodyTail } from "@/components/panel/customers-screen-body-tail";
import type { CustomersScreenBodyProps } from "@/components/panel/customers-screen-body-props";

export function CustomersScreenBody(props: CustomersScreenBodyProps) {
  return (
    <>
      <CustomersScreenBoard
        openTasks={props.openTasks}
        filteredTasks={props.filteredTasks}
        byStage={props.byStage}
        pipelineReady={props.pipelineReady}
        crmProReady={props.crmProReady}
        assignees={props.assignees}
        assigneeLabel={props.assigneeLabel}
        canOpenInbox={props.canOpenInbox}
        boardFilter={props.boardFilter}
      />
      <CustomersScreenBodyTail {...props} />
    </>
  );
}