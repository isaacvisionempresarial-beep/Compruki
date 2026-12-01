"use client";

import {
  CustomersAccountsPanel,
  CustomersContactsPanel,
} from "@/components/panel/customers-contacts-panel";
import { CustomersPriorityPanel } from "@/components/panel/customers-priority-panel";
import { CustomersScreenBoard } from "@/components/panel/customers-screen-board";
import type { CustomersScreenBodyProps } from "@/components/panel/customers-screen-body-props";

export function CustomersScreenBody({
  accounts,
  openTasks,
  filteredTasks,
  visibleContacts,
  contacts,
  byStage,
  pipelineReady,
  crmProReady,
  assignees,
  assigneeLabel,
  canOpenInbox,
  boardFilter,
  tableReady,
  priority,
  ag07Enabled,
}: CustomersScreenBodyProps) {
  return (
    <>
      <CustomersScreenBoard
        openTasks={openTasks}
        filteredTasks={filteredTasks}
        byStage={byStage}
        pipelineReady={pipelineReady}
        crmProReady={crmProReady}
        assignees={assignees}
        assigneeLabel={assigneeLabel}
        canOpenInbox={canOpenInbox}
        boardFilter={boardFilter}
      />

      <CustomersPriorityPanel
        priority={priority}
        ag07Enabled={ag07Enabled}
        tableReady={tableReady}
        boardFilter={boardFilter}
        canOpenInbox={canOpenInbox}
      />

      <CustomersContactsPanel
        contacts={visibleContacts}
        allContactsEmpty={contacts.length === 0}
        assignees={assignees}
        tableReady={tableReady}
        crmProReady={crmProReady}
        boardFilter={boardFilter}
        canOpenInbox={canOpenInbox}
      />

      <CustomersAccountsPanel accounts={accounts} />
    </>
  );
}
