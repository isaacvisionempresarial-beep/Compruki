"use client";

import { CustomersScreenBody } from "@/components/panel/customers-screen-body";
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

      <CustomersScreenBody
        accounts={accounts}
        openTasks={openTasks}
        filteredTasks={filteredTasks}
        visibleContacts={visibleContacts}
        contacts={contacts}
        byStage={byStage}
        pipelineReady={pipelineReady}
        crmProReady={crmProReady}
        assignees={assignees}
        assigneeLabel={assigneeLabel}
        canOpenInbox={canOpenInbox}
        boardFilter={boardFilter}
        tableReady={tableReady}
        priority={priority}
        ag07Enabled={ag07Enabled}
      />
    </div>
  );
}