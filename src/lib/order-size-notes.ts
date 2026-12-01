import { canEditLines } from "@/lib/order-edit-gates";
import { sizeGapsForOrder, type SizeGuide } from "@/lib/order-size-gaps";

type SizeGap = ReturnType<typeof sizeGapsForOrder>[number];
const words = (gap: SizeGap) => (gap.kind === "tamano" ? { noun: "tamaño", article: "el", Article: "El" } : { noun: "talla", article: "la", Article: "La" });
const goneLead = (gap: SizeGap) => `${words(gap).Article} ${words(gap).noun} ${gap.chosen} de ${gap.title} ya no está en la ficha.`;

export function missingSizeQueueNote(order: Parameters<typeof canEditLines>[0] & { lines: Array<{ sku: string; title: string; variant?: string }> }, guides: SizeGuide[]) {
  if (!canEditLines(order)) return "";
  const notes = sizeGapsForOrder(order, guides)
    .map((gap) => {
      const { noun, article } = words(gap);
      return gap.chosen ? `${gap.title}: ese ${noun} ya no está.` : `Falta ${article} ${noun} de ${gap.title}.`;
    })
    .join(" ");
  return notes ? `${notes} Confirmar queda bloqueado. El total guardado no cambia.` : "";
}

export function missingSizeNote(order: Parameters<typeof canEditLines>[0] & { lines: Array<{ sku: string; title: string; variant?: string }> }, guides: SizeGuide[]) {
  return sizeGapsForOrder(order, guides)
    .map((gap) => {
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
    })
    .join(" ");
}

export function confirmSizeError(order: { lines: Array<{ sku: string; title: string; variant?: string }> }, guides: SizeGuide[]) {
  const notes = sizeGapsForOrder(order, guides).map((gap) => {
    const { noun, article } = words(gap);
    return gap.chosen ? `${goneLead(gap)} Elige otro antes de confirmar.` : `Elige ${article} ${noun} de ${gap.title} antes de confirmar.`;
  });
  return notes.length > 0 ? notes.join(" ") : null;
}
