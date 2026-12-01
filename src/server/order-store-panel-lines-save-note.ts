import { formatCop } from "@/lib/format";

export function orderLinesSaveNote(lead: string, total: number, previousTotal: number) {
  const totalNote =
    total === previousTotal ? "El total guardado no cambió." : `El total guardado quedó en ${formatCop(total)}.`;
  return `${lead} ${totalNote} No es dinero cobrado. El precio guardado de cada línea que sigue no cambió. El catálogo no cambió. Dropi no está conectado: no se entera desde aquí.`;
}
