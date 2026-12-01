export function DropiCopyStatus({ copied }: { copied: "ok" | "fail" | null }) {
  if (copied === "ok") {
    return (
      <p role="status" className="text-sm text-accent-strong">
        Listo para pegarlo en Dropi. Dropi no está conectado: desde aquí no se crea el pedido ni cambia el total guardado.
      </p>
    );
  }
  if (copied === "fail") {
    return (
      <p role="alert" className="text-sm font-semibold text-danger">
        No se pudo copiar. El texto queda seleccionado para copiarlo a mano. No cobra. El total guardado no cambia.
      </p>
    );
  }
  return null;
}
