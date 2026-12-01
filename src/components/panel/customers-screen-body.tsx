"use client";

import {
  CustomersAccountsPanel,
  CustomersContactsPanel,
} from "@/components/panel/customers-contacts-panel";
import { CustomersPriorityPanel } from "@/components/panel/customers-priority-panel";
import { CustomersScreenBoard } from "@/components/panel/customers-screen-board";
import type { BoardFilter, CrmAssignee } from "@/components/panel/customers-screen-shared";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import type { CrmContact } from "@/lib/crm-contacts";
import type { FollowupPriority as AgentPriority } from "@/server/agent-followup-priority";
import type { RegisteredStoreAccount } from "@/server/customer-auth";
import type { FollowupTask } from "@/server/followups";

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
}: {
  accounts: RegisteredStoreAccount[];
  openTasks: FollowupTask[];
  filteredTasks: FollowupTask[];
  visibleContacts: CrmContact[];
  contacts: CrmContact[];
  byStage: Record<FollowupStageId, FollowupTask[]>;
  pipelineReady: boolean;
  crmProReady: boolean;
  assignees: CrmAssignee[];
  assigneeLabel: (userId: string) => string;
  canOpenInbox: boolean;
  boardFilter: BoardFilter;
  tableReady: boolean;
  priority: AgentPriority | null;
  ag07Enabled: boolean;
}) {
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