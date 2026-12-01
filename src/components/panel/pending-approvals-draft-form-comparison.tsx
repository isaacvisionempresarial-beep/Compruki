"use client";

import { useState } from "react";
import type { PendingApproval } from "@/server/agent-central";
import { PendingApprovalsDraftComparisonBody } from "@/components/panel/pending-approvals-draft-form-comparison-body";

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
        <PendingApprovalsDraftComparisonBody
          preview={preview}
          canApproveCatalog={canApproveCatalog}
          diffs={diffs}
        />
      ) : null}
    </div>
  );
}
