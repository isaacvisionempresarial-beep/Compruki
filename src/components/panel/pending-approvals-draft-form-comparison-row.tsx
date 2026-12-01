"use client";

import { clip } from "@/components/panel/pending-approvals-draft-form-helpers";

export function PendingApprovalsDraftComparisonRow({ diff, canApproveCatalog }: {
  diff: { field: string; before: string; after: string; changed: boolean };
  canApproveCatalog: boolean;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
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
  );
}
