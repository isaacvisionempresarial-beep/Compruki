"use client";

import { CustomersScreenBody } from "@/components/panel/customers-screen-body";
import { CustomersScreenHeader } from "@/components/panel/customers-screen-header";
import type { CustomersScreenProps } from "@/components/panel/customers-screen-props";
import { customersAssigneeLabel } from "@/components/panel/customers-screen-assignee";
import type { useCustomersScreenState } from "@/components/panel/customers-screen-state";

type State = ReturnType<typeof useCustomersScreenState>;

export function CustomersScreenView({
  props,
  state,
}: {
  props: CustomersScreenProps;
  state: State;
}) {
  const {
    accounts = [],
    contacts,
    openTasks,
    assignees = [],
    tableReady,
    pipelineReady = true,
    crmProReady = false,
    priority = null,
    ag07Enabled = true,
    flash = null,
    error = null,
    policyError = null,
    canOpenInbox = true,
  } = props;

  return (
    <div className="mx-auto max-w-[1600px] pb-6">
      <CustomersScreenHeader
        filterCounts={state.filterCounts}
        boardFilter={state.boardFilter}
        setBoardFilter={state.setBoardFilter}
        canOpenInbox={canOpenInbox}
        tableReady={tableReady}
        pipelineReady={pipelineReady}
        crmProReady={crmProReady}
        flash={flash}
        error={error}
        policyError={policyError}
      />
      <CustomersScreenBody
        accounts={accounts}
        openTasks={openTasks}
        filteredTasks={state.filteredTasks}
        visibleContacts={state.visibleContacts}
        contacts={contacts}
        byStage={state.byStage}
        pipelineReady={pipelineReady}
        crmProReady={crmProReady}
        assignees={assignees}
        assigneeLabel={(id) => customersAssigneeLabel(assignees, id)}
        canOpenInbox={canOpenInbox}
        boardFilter={state.boardFilter}
        tableReady={tableReady}
        priority={priority}
        ag07Enabled={ag07Enabled}
      />
    </div>
  );
}
