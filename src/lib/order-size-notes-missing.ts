import { canEditLines } from "@/lib/order-edit-gates";
import { sizeGapsForOrder, type SizeGuide } from "@/lib/order-size-gaps";
import { goneLead, words } from "@/lib/order-size-notes-words";

export function missingSizeNote(order: Parameters<typeof canEditLines>[0] & { lines: Array<{ sku: string; title: string; variant?: string }> }, guides: SizeGuide[]) {
  return sizeGapsForOrder(order, guides).map((gap) => {
    const { noun, article } = words(gap);
    if (gap.chosen) {
      const change = article === "el" ? "Cámbialo" : "Cámbiala";
      return canEditLines(order)
        ? `${goneLead(gap)} ${change} antes de confirmar: el texto para Dropi sigue con el anterior.`
        : `${goneLead(gap)} El texto para Dropi sigue con ese nombre.`;
    }
    return canEditLines(order)
      ? `Falta ${article} ${noun} de ${gap.title}. El texto para Dropi no lo lleva y el pedido no se confirma hasta que lo anotes.`
      : `Este pedido no tiene ${article} ${noun} de ${gap.title}. El texto para Dropi no lo lleva.`;
  }).join(" ");
}
