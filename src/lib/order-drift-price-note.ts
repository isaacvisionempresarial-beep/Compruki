import { formatCop } from "@/lib/format";

export function priceDriftNote(drifts: Array<{ title: string; stored: number; current: number }>) {
  if (drifts.length === 0) return "";
  if (drifts.length === 1) {
    const drift = drifts[0];
    return `La ficha de ${drift.title} hoy está en ${formatCop(drift.current)}. Este pedido guardó ${formatCop(drift.stored)}. Cambiar la ficha no reescribe el total guardado. No es dinero cobrado.`;
  }
  return `La ficha cambió en ${drifts.map((drift) => drift.title).join(", ")}. Este pedido conserva el precio guardado. Cambiar la ficha no reescribe el total guardado. No es dinero cobrado.`;
}
