import { formatCop } from "@/lib/format";

export function costDriftNote(drifts: Array<{ title: string; fields: Array<{ label: string; stored: number; current: number }> }>) {
  if (drifts.length === 0) return "";
  const tail = "Cambiar la ficha no reescribe lo guardado. No es dinero cobrado. El total guardado no cambia.";
  if (drifts.length === 1) {
    const drift = drifts[0];
    const today = drift.fields.map((field) => `${field.label} en ${formatCop(field.current)}`).join(", ");
    const stored = drift.fields.map((field) => `${field.label} en ${formatCop(field.stored)}`).join(", ");
    return `La ficha de ${drift.title} hoy tiene ${today}. Este pedido guardó ${stored}. ${tail}`;
  }
  return `La ficha cambió el costo guardado en ${drifts.map((drift) => drift.title).join(", ")}. Este pedido conserva esas cifras. ${tail}`;
}