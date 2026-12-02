import { sizeChoiceLabel } from "@/lib/catalog";
import type { OrderLine } from "@/lib/store-order";
export function sizeApplySummary(changes: Array<{ line: OrderLine; hadChoice: boolean }>) {
  const only = changes.length === 1 ? changes[0] : null;
  const lead = only
    ? `${only.hadChoice ? "Cambió" : "Eligió"} ${only.line.sizeKind === "tamano" ? "el tamaño" : "la talla"} de ${only.line.title}: quedó ${sizeChoiceLabel(only.line.sizeKind, only.line.variant ?? "")}.`
    : "Actualizó las tallas o tamaños del pedido.";
  return `${lead} El total guardado no cambió. El precio de la línea tampoco. Nadie cobra en la tienda. El catálogo no cambió.`;
}
