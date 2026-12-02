export function PendingApprovalsDraftComparisonNote({ canApproveCatalog }: { canApproveCatalog: boolean }) {
  return (
    <p className="border-t border-line pt-2 text-xs text-muted">
      {canApproveCatalog
        ? "«Si apruebas» sigue el texto de este formulario. Un título vacío conserva el del catálogo."
        : "El texto queda como está. Solo el propietario lo aprueba y lo escribe. Un título vacío conserva el del catálogo."}
    </p>
  );
}
