"use client";

import { cx } from "@/lib/cx";

export function CustomersScreenHeaderStatus({
  tableReady,
  pipelineReady,
  crmProReady,
  flash,
  error,
  policyError,
}: {
  tableReady: boolean;
  pipelineReady: boolean;
  crmProReady: boolean;
  flash: string | null;
  error: string | null;
  policyError: string | null;
}) {
  return (
    <>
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