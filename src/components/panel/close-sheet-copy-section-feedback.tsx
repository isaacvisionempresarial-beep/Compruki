export function CloseSheetCopySectionFeedback({ copied }: { copied: "ok" | "fail" | null }) {
  if (copied === "ok") {
    return (
      <p role="status" className="mt-2 text-sm text-accent-strong">
        Listo para pegarlo a mano. No cambia pedidos ni crea Dropi.
      </p>
    );
  }
  if (copied === "fail") {
    return (
      <p role="alert" className="mt-2 text-sm font-semibold text-danger">
        No se pudo copiar. Intenta de nuevo.
      </p>
    );
  }
  return null;
}