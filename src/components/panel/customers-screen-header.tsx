"use client";

import Link from "next/link";
import { cx } from "@/lib/cx";
import type { BoardFilter } from "@/components/panel/customers-screen-shared";

export function CustomersScreenHeader({
  filterCounts,
  boardFilter,
  setBoardFilter,
  canOpenInbox,
  tableReady,
  pipelineReady,
  crmProReady,
  flash,
  error,
  policyError,
}: {
  filterCounts: {
    all: number;
    mine: number;
    overdue: number;
    today: number;
    high: number;
  };
  boardFilter: BoardFilter;
  setBoardFilter: (value: BoardFilter) => void;
  canOpenInbox: boolean;
  tableReady: boolean;
  pipelineReady: boolean;
  crmProReady: boolean;
  flash: string | null;
  error: string | null;
  policyError: string | null;
}) {
  return (
    <>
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
    </>
  );
}