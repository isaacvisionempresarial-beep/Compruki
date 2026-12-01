import { sizeChoiceLabel } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { type CustomerOrder } from "@/lib/store-order";
import { type CustomerSizeChoice } from "@/components/store/confirmation-shared";

export function customerSizeFormPreview(
  order: CustomerOrder,
  choices: Array<CustomerSizeChoice | null>,
  picked: string[],
  canSave: boolean,
  onlySize: boolean,
  onlyFit: boolean,
  wasMissing: boolean,
) {
  const selectionPreview = canSave
    ? order.lines
        .map((line, index) => {
          const choice = choices[index];
          if (!choice) return "";
          return `${line.title}: ${sizeChoiceLabel(choice.sizeKind, picked[index] ?? "")}`;
        })
        .filter(Boolean)
        .join(". ")
    : "";
  if (!selectionPreview) return null;
  const missingNote = wasMissing
    ? onlySize
      ? " Con el tamaño anotado, la tienda puede confirmarlo."
      : onlyFit
        ? " Con la talla anotada, la tienda puede confirmarlo."
        : " Con la talla o el tamaño anotado, la tienda puede confirmarlo."
    : "";
  return `Si guardas, queda así: ${selectionPreview}. El total guardado sigue en ${formatCop(order.total)}.${missingNote}`;
}
