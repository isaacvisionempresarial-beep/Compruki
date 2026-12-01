export function OrderPreparePanelPackBodyCopyStatus({ copied }: { copied: "ok" | "fail" | null }) {
  if (copied === "ok") {
    return (
      <p role="status" className="text-xs text-accent-strong">
        Listo para pegarlo a mano. Desde aquí no se crea el pedido afuera.
      </p>
    );
  }
  if (copied === "fail") {
    return (
      <p role="alert" className="text-xs text-danger">
        No se pudo copiar.
      </p>
    );
  }
  return null;
}