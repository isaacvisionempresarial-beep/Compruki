import { sizeChoiceLabel } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { orderCustomerPayable } from "@/lib/loyalty-math";
import { type CustomerOrder } from "@/lib/store-order";
import { type CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { sizePreviewMissingNote } from "@/components/store/confirmation-customer-size-form-preview-note";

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
          return choice ? `${line.title}: ${sizeChoiceLabel(choice.sizeKind, picked[index] ?? "")}` : "";
        })
        .filter(Boolean)
        .join(". ")
    : "";
  if (!selectionPreview) return null;
  const payable = orderCustomerPayable(order.total, order.pointsDiscountCop, order.sameShipDiscountCop);
  return `Si guardas, queda así: ${selectionPreview}. El total al recibir sigue en ${formatCop(payable)}.${wasMissing ? sizePreviewMissingNote(onlySize, onlyFit) : ""}`;
}
