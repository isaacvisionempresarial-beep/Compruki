"use client";

import { useEffect, useMemo, useState } from "react";
import { phonesMatchLast10, type CrmContact } from "@/lib/crm-contacts";
import { groupFollowupsByStage } from "@/lib/crm-pipeline";
import { usePanelQuery } from "@/components/panel/panel-shell";
import {
  CustomersAccountsPanel,
  CustomersContactsPanel,
} from "@/components/panel/customers-contacts-panel";
import { CustomersPriorityPanel } from "@/components/panel/customers-priority-panel";
import { CustomersScreenBoard } from "@/components/panel/customers-screen-board";
import { CustomersScreenHeader } from "@/components/panel/customers-screen-header";
import {
  computeCrmBoardCounts,
  type BoardFilter,
  type CrmAssignee,
} from "@/components/panel/customers-screen-shared";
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
  const [boardFilter, setBoardFilter] = useState<BoardFilter>(initialBoardFilter);
  const today = new Date().toISOString().slice(0, 10);
  const panelQuery = usePanelQuery().trim().toLocaleLowerCase("es");
  const panelDigits = panelQuery.replace(/\D/g, "");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (boardFilter === "all") url.searchParams.delete("f");
    else url.searchParams.set("f", boardFilter);
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) window.history.replaceState(null, "", next);
  }, [boardFilter]);

  const matchesPanelQuery = (phone: string, name: string) => {
    if (!panelQuery) return true;
    const hay = `${name} ${phone}`.toLocaleLowerCase("es");
    if (hay.includes(panelQuery)) return true;
    if (phonesMatchLast10(phone, panelQuery)) return true;
    if (panelDigits && phone.replace(/\D/g, "").includes(panelDigits)) return true;
    return false;
  };

  const filteredTasks = useMemo(() => {
    let list = openTasks;
    if (boardFilter === "mine") {
      list = list.filter((task) => task.assignedTo && task.assignedTo === actorUserId);
    } else if (boardFilter === "overdue") {
      list = list.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today);
    } else if (boardFilter === "today") {
      list = list.filter((task) => task.dueAt && task.dueAt.slice(0, 10) === today);
    } else if (boardFilter === "high") {
      list = list.filter((task) => task.priority === "high");
    }
    if (panelQuery) {
      list = list.filter((task) => matchesPanelQuery(task.phone, task.customerName));
    }
    return list;
  }, [openTasks, boardFilter, actorUserId, today, panelQuery, panelDigits]);

  const visibleContacts = useMemo(() => {
    if (!panelQuery) return contacts;
    return contacts.filter((contact) => matchesPanelQuery(contact.phone, contact.customerName));
  }, [contacts, panelQuery, panelDigits]);

  const byStage = groupFollowupsByStage(filteredTasks);
  const filterCounts = useMemo(
    () => computeCrmBoardCounts(openTasks, actorUserId, today, boardBadges),
    [openTasks, actorUserId, today, boardBadges],
  );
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