import type { ProductSource } from "@/lib/store-order";

export function sourceNote(source: ProductSource) {
  const base = source.returned ? "Sale del margen y de la utilidad."
    : source.realized && source.missingCost ? "Sin costo guardado, no entra el monto en la utilidad."
    : source.realized ? "Entra en el margen estimado y en la utilidad realizada."
    : source.missingCost ? "Sin costo guardado, no suma margen."
    : "Entra en el margen estimado. Todavía no está en la utilidad realizada.";
  return `${base} No es dinero cobrado ni el total guardado.`;
}
