import { canEditLines } from "@/lib/order-edit-gates";
import type { SizeGuide } from "@/lib/order-size-gaps";
import { sizeGapsForOrder } from "@/lib/order-size-gaps";

export function missingSizeQueueNote(order: Parameters<typeof canEditLines>[0] & { lines: Array<{ sku: string; title: string; variant?: string }> }, guides: SizeGuide[]) {
  if (!canEditLines(order)) return "";
  const notes = sizeGapsForOrder(order, guides)
    .map((gap) => {
      const noun = gap.kind === "tamano" ? "tamaño" : "talla";
      const article = gap.kind === "tamano" ? "el" : "la";
      return gap.chosen ? `${gap.title}: ese ${noun} ya no está.` : `Falta ${article} ${noun} de ${gap.title}.`;
    })
    .join(" ");
  return notes ? `${notes} Confirmar queda bloqueado. El total guardado no cambia.` : "";
}

export function missingSizeNote(order: Parameters<typeof canEditLines>[0] & { lines: Array<{ sku: string; title: string; variant?: string }> }, guides: SizeGuide[]) {
  return sizeGapsForOrder(order, guides)
    .map((gap) => {
      const noun = gap.kind === "tamano" ? "tamaño" : "talla";
      const article = gap.kind === "tamano" ? "el" : "la";
      if (gap.chosen) {
        const lead = `${article === "el" ? "El" : "La"} ${noun} ${gap.chosen} de ${gap.title} ya no está en la ficha.`;
        const change = article === "el" ? "Cámbialo" : "Cámbiala";
        return canEditLines(order)
          ? `${lead} ${change} antes de confirmar: el texto para Dropi sigue con el anterior.`
          : `${lead} El texto para Dropi sigue con ese nombre.`;
      }
      return canEditLines(order)
        ? `Falta ${article} ${noun} de ${gap.title}. El texto para Dropi no lo lleva y el pedido no se confirma hasta que lo anotes.`
        : `Este pedido no tiene ${article} ${noun} de ${gap.title}. El texto para Dropi no lo lleva.`;
    })
    .join(" ");
}

export function confirmSizeError(order: { lines: Array<{ sku: string; title: string; variant?: string }> }, guides: SizeGuide[]) {
  const notes = sizeGapsForOrder(order, guides).map((gap) => {
    const noun = gap.kind === "tamano" ? "tamaño" : "talla";
    const article = gap.kind === "tamano" ? "el" : "la";
    if (gap.chosen) {
      const lead = `${article === "el" ? "El" : "La"} ${noun} ${gap.chosen} de ${gap.title} ya no está en la ficha.`;
      return `${lead} Elige otro antes de confirmar.`;
    }
    return `Elige ${article} ${noun} de ${gap.title} antes de confirmar.`;
  });
  return notes.length > 0 ? notes.join(" ") : null;
}