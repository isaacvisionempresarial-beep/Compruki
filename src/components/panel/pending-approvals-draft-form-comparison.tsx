"use client";

import { useState } from "react";
import type { PendingApproval } from "@/server/agent-central";
import { clip } from "@/components/panel/pending-approvals-draft-form-helpers";

export function PendingApprovalsDraftComparison({
  preview,
  canApproveCatalog,
  diffs,
}: {
  preview: NonNullable<PendingApproval["preview"]>;
  canApproveCatalog: boolean;
  diffs: Array<{ field: string; before: string; after: string; changed: boolean }>;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-[10px] border border-line bg-canvas px-3 py-2">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Comparación</p>
          <p className="mt-0.5 text-sm font-semibold">Antes / después → {preview.applyTarget || "catálogo"}</p>
        </div>
        <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            {open ? "Ocultar" : "Ver comparación"}
          </button>
        </nav>
      </div>
      {open ? (
        <div className="mt-2 space-y-3">
          {preview.catalogError ? (
            <p role="alert" className="font-medium text-danger">
              {preview.catalogError}
            </p>
          ) : (
            diffs.map((diff) => (
              <div key={diff.field} className="grid gap-2 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{diff.field} · ahora</p>
                  <p className="mt-1 whitespace-pre-wrap text-muted">{clip(diff.before)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
                    {diff.field} · {canApproveCatalog ? "si apruebas" : "si el propietario aprueba"}
                    {diff.changed ? "" : " · igual"}
                  </p>
                  <p className={`mt-1 whitespace-pre-wrap ${diff.changed ? "font-medium text-ink" : "text-muted"}`}>
                    {clip(diff.after)}
                  </p>
                </div>
              </div>
            ))
          )}
          <p className="border-t border-line pt-2 text-xs text-muted">
            {canApproveCatalog
              ? "«Si apruebas» sigue el texto de este formulario. Un título vacío conserva el del catálogo."
              : "El texto queda como está. Solo el propietario lo aprueba y lo escribe. Un título vacío conserva el del catálogo."}
          </p>
        </div>
      ) : null}
    </div>
  );
}