"use client";

export function CustomerNoteStatus({ copied }: { copied: "ok" | "fail" | null }) {
  if (copied === "ok") {
    return (
      <p role="status" className="text-sm text-accent-strong">
        Listo para pegarlo. Desde aquí no se envía ni cambia el total guardado.
      </p>
    );
  }
  if (copied === "fail") {
    return (
      <p role="alert" className="text-sm font-semibold text-danger">
        No se pudo copiar. El mensaje queda seleccionado para copiarlo a mano.
      </p>
    );
  }
  return null;
}
