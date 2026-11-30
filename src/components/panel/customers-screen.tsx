"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { phonesMatchLast10, type CrmContact } from "@/lib/crm-contacts";
import { FOLLOWUP_OPEN_STAGES, groupFollowupsByStage } from "@/lib/crm-pipeline";
import { cx } from "@/lib/cx";
import { usePanelQuery } from "@/components/panel/panel-shell";
import {
  CustomersAccountsPanel,
  CustomersContactsPanel,
} from "@/components/panel/customers-contacts-panel";
import { PipelineCard } from "@/components/panel/customers-pipeline-card";
import { CustomersPriorityPanel } from "@/components/panel/customers-priority-panel";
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Operación</p>
          <h1 className="mt-0.5 text-xl leading-6 font-extrabold tracking-tight">CRM · Pipeline</h1>
          <p className="mt-0.5 text-[11px] text-muted">
            {filterCounts.all} abiertos · Lead → Postventa
            {canOpenInbox ? (
              <>
                {" · "}
                <Link href="/panel/inbox" className="font-semibold text-accent-strong hover:underline">
                  Inbox
                </Link>
              </>
            ) : null}
          </p>
        </div>
        <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filtro del tablero">
          {(
            [
              ["all", "Todos", filterCounts.all],
              ["mine", "Míos", filterCounts.mine],
              ["overdue", "Venc.", filterCounts.overdue],
              ["today", "Hoy", filterCounts.today],
              ["high", "Alta", filterCounts.high],
            ] as const
          ).map(([id, label, count]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={boardFilter === id}
              onClick={() => setBoardFilter(id)}
              className={cx(
                "inline-flex h-7 items-center gap-1 rounded-[6px] px-2 text-[11px] font-semibold",
                boardFilter === id
                  ? id === "overdue"
                    ? "bg-danger text-canvas"
                    : id === "today" || id === "high"
                      ? "bg-warning text-canvas"
                      : "bg-ink text-canvas"
                  : id === "overdue" && count > 0
                    ? "bg-danger-tint text-danger"
                    : (id === "today" || id === "high") && count > 0
                      ? "bg-warning-tint text-warning"
                      : "bg-subtle text-muted hover:text-ink",
              )}
            >
              {label}
              <span className="tabular-nums opacity-80">{count}</span>
            </button>
          ))}
        </div>
      </div>

      {!tableReady ? (
        <p role="status" className="mt-2 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] text-warning">
          Falta followup_tasks (013).
        </p>
      ) : null}
      {tableReady && !pipelineReady ? (
        <p role="status" className="mt-2 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] text-warning">
          Falta stage (014 / 021).
        </p>
      ) : null}
      {tableReady && pipelineReady && !crmProReady ? (
        <p role="status" className="mt-2 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] text-warning">
          Para responsable/vencimiento: <code className="text-ink">022_crm_pipeline_pro.sql</code>.
        </p>
      ) : null}
      {flash ? (
        <p
          className={cx(
            "mt-2 text-[11px] font-medium",
            flash.includes("no se pudo") ? "text-warning" : "text-accent-strong",
          )}
        >
          {flash}
        </p>
      ) : null}
      {error ? <p className="mt-2 text-[11px] font-medium text-danger">{error}</p> : null}
      {policyError ? <p className="mt-2 text-[11px] font-medium text-danger">{policyError}</p> : null}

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
