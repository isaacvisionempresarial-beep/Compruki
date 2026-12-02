import { formatCop } from "@/lib/format";
import type { ProductResult } from "@/lib/order-close-types";

export function returnedPhrase(row: ProductResult) {
  return row.returnFreight > 0
    ? `${formatCop(row.returnedAmount)} · total guardado · flete de devolución ${formatCop(row.returnFreight)} resta de la utilidad`
    : `${formatCop(row.returnedAmount)} · total guardado · no entra a la utilidad`;
}
