"use client";

import {
  CustomersAccountsPanel,
  CustomersContactsPanel,
} from "@/components/panel/customers-contacts-panel";
import { CustomersPriorityPanel } from "@/components/panel/customers-priority-panel";
import { CustomersScreenBoard } from "@/components/panel/customers-screen-board";
import { CustomersScreenHeader } from "@/components/panel/customers-screen-header";
import { useCustomersScreenState } from "@/components/panel/customers-screen-state";
import {
  type BoardFilter,
  type CrmAssignee,
} from "@/components/panel/customers-screen-shared";
import type { CrmContact } from "@/lib/crm-contacts";
import type { FollowupPriority as AgentPriority } from "@/server/agent-followup-priority";
import type { RegisteredStoreAccount } from "@/server/customer-auth";
import type { FollowupTask } from "@/server/followups";

export type { CrmAssignee } from "@/components/panel/customers-screen-shared";

export function CustomersScreen({
  accounts = [],
  contacts,
  openTasks,
  assignees = [],
  actorUserId = "",
  initialBoardFilter = "all",
  tableReady,
  pipelineReady = true,
  crmProReady = false,
  priority = null,
  ag07Enabled = true,
  flash = null,
  error = null,
  policyError = null,
  canOpenInbox = true,
  boardBadges = null,
}: {
  accounts?: RegisteredStoreAccount[];
  contacts: CrmContact[];
  openTasks: FollowupTask[];
  assignees?: CrmAssignee[];
  actorUserId?: string;
  initialBoardFilter?: BoardFilter;
  tableReady: boolean;
  pipelineReady?: boolean;
  crmProReady?: boolean;
  priority?: AgentPriority | null;
  ag07Enabled?: boolean;
  flash?: string | null;
  error?: string | null;
  policyError?: string | null;
  /** Quién tiene whatsapp_manage; sin eso el Inbox redirige y frustra. */
  canOpenInbox?: boolean;
  /** Conteos exactos del tablero (DB); el listado local puede ser un subset del tope 400. */
  boardBadges?: {
    all: number;
    mine: number;
    overdue: number;
    today: number;
    high: number;
  } | null;
}) {
  const { boardFilter, setBoardFilter, filteredTasks, visibleContacts, byStage, filterCounts } =
    useCustomersScreenState({
      openTasks,
      contacts,
      actorUserId,
      initialBoardFilter,
      boardBadges,
    });

  const assigneeLabel = (userId: string) =>
    userId ? assignees.find((item) => item.userId === userId)?.name || "Asignado" : "Libre";

  return (
    <div className="mx-auto max-w-[1600px] pb-6">
      <CustomersScreenHeader
        filterCounts={filterCounts}
        boardFilter={boardFilter}
        setBoardFilter={setBoardFilter}
        canOpenInbox={canOpenInbox}
        tableReady={tableReady}
        pipelineReady={pipelineReady}
        crmProReady={crmProReady}
        flash={flash}
        error={error}
        policyError={policyError}
      />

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
    </div>
  );
}