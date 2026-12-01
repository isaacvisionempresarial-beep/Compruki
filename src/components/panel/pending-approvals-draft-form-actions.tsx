"use client";

import type { ResolveApprovalState } from "@/server/approval-actions";

export function PendingApprovalsDraftFormActions({
  pending,
  approveDisabled,
  canApproveCatalog,
  state,
}: {
  pending: boolean;
  approveDisabled: boolean;
  canApproveCatalog: boolean;
  state: ResolveApprovalState;
}) {
  return (
    <>
      {approveDisabled ? (
        <p role="status" className="text-sm font-medium text-coral">
          No se puede aprobar: el SKU no está en el catálogo local. Puedes rechazar el borrador.
        </p>
      ) : null}
      {!canApproveCatalog ? (
        <p role="status" className="text-sm font-medium text-coral">
          Solo el propietario puede aprobar y escribir en el catálogo. Puedes rechazar el borrador.
        </p>
      ) : null}
      <p className="text-xs leading-5 text-muted">
        {canApproveCatalog
          ? "Escribe el texto de la ficha. El precio y la publicación no cambian."
          : "Si el propietario lo aprueba, escribe ese texto. El precio y la publicación no cambian."}
      </p>
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          name="decision"
          value="approve"
          title="Aprobarlo escribe el texto. El precio y la publicación no cambian."
          disabled={pending || approveDisabled || !canApproveCatalog}
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
        >
          {pending ? "…" : "Aprobar texto"}
        </button>
        <button
          type="submit"
          name="decision"
          value="reject"
          title="Rechazarlo no escribe en el catálogo ni cobra."
          disabled={pending}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-55"
        >
          {pending ? "…" : "Rechazar"}
        </button>
      </nav>
      {state.error ? (
        <p role="alert" className="text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p role="status" className="text-sm font-medium text-accent-strong">
          {state.message}
        </p>
      ) : null}
    </>
  );
}