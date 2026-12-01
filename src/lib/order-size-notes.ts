import { canEditLines } from "@/lib/order-edit-gates";
import { sizeGapsForOrder, type SizeGuide } from "@/lib/order-size-gaps";
import { goneLead, words } from "@/lib/order-size-notes-words";

export { missingSizeNote } from "@/lib/order-size-notes-missing";

export function missingSizeQueueNote(order: Parameters<typeof canEditLines>[0] & { lines: Array<{ sku: string; title: string; variant?: string }> }, guides: SizeGuide[]) {
  if (!canEditLines(order)) return "";
  const notes = sizeGapsForOrder(order, guides).map((gap) => {
    const { noun, article } = words(gap);
    return gap.chosen ? `${gap.title}: ese ${noun} ya no está.` : `Falta ${article} ${noun} de ${gap.title}.`;
  }).join(" ");
  return notes ? `${notes} Confirmar queda bloqueado. El total guardado no cambia.` : "";
}

export function confirmSizeError(order: { lines: Array<{ sku: string; title: string; variant?: string }> }, guides: SizeGuide[]) {
  const notes = sizeGapsForOrder(order, guides).map((gap) => {
    const { noun, article } = words(gap);
    return gap.chosen ? `${goneLead(gap)} Elige otro antes de confirmar.` : `Elige ${article} ${noun} de ${gap.title} antes de confirmar.`;
  });
  return notes.length > 0 ? notes.join(" ") : null;
}
