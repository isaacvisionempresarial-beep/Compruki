import { STATUS_LABEL } from "@/lib/demo-data";
import type { ProductResult } from "@/lib/order-close-types";
import { estimatedPhrase, realizedPhrase, returnedPhrase } from "@/lib/order-sheets-close-products-row-phrases";

export function closeProductSummaryLines(row: ProductResult) {
  const sources = row.sources.map((source) => `${source.number} ${STATUS_LABEL[source.status]}`).join(", ");
  return {
    sources: sources ? `Pedidos: ${sources}.` : "Sin pedidos en la cuenta.",
    estimated: `Margen estimado: ${estimatedPhrase(row)}. No es dinero cobrado.`,
    realized: `Utilidad realizada: ${realizedPhrase(row)}. No es el total guardado.`,
    returned: `Devuelto: ${returnedPhrase(row)}.`,
  };
}
