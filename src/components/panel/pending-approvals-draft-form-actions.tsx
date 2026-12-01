"use client";

import type { ResolveApprovalState } from "@/server/approval-actions";
import { PendingApprovalsDraftFormActionsTools } from "@/components/panel/pending-approvals-draft-form-actions-tools";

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
      <PendingApprovalsDraftFormActionsTools
        pending={pending}
        approveDisabled={approveDisabled}
        canApproveCatalog={canApproveCatalog}
        state={state}
      />
    </>
  );
}
