import type { OrderAction } from "@/lib/store-order";

export function saleStopSummary(action: OrderAction, summary: string, wasCollected: boolean) {
  if (action !== "incidencia" && action !== "cancelar" && action !== "devolver") return summary;
  const note = `${summary} El total guardado no cambió. Nadie cobra en el sitio.`;
  if (action === "devolver" && wasCollected) return `${note} Se quitó la marca de cobro.`;
  return note;
}
