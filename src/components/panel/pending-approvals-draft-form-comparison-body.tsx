"use client";

import type { PendingApproval } from "@/server/agent-central";
import { PendingApprovalsDraftComparisonRow } from "@/components/panel/pending-approvals-draft-form-comparison-row";

export function PendingApprovalsDraftComparisonBody({ preview, canApproveCatalog, diffs }: {
  preview: NonNullable<PendingApproval["preview"]>;
  canApproveCatalog: boolean;
  diffs: Array<{ field: string; before: string; after: string; changed: boolean }>;
}) {
  return (
    <div className="mt-2 space-y-3">
      {preview.catalogError ? (
        <p role="alert" className="font-medium text-danger">{preview.catalogError}</p>
      ) : (
        diffs.map((diff) => (
          <PendingApprovalsDraftComparisonRow key={diff.field} diff={diff} canApproveCatalog={canApproveCatalog} />
        ))
      )}
      <p className="border-t border-line pt-2 text-xs text-muted">
        {canApproveCatalog
          ? "«Si apruebas» sigue el texto de este formulario. Un título vacío conserva el del catálogo."
          : "El texto queda como está. Solo el propietario lo aprueba y lo escribe. Un título vacío conserva el del catálogo."}
      </p>
    </div>
  );
}
