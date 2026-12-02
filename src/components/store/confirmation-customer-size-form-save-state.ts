import { type CustomerOrder } from "@/lib/store-order";
import { type CustomerSizeChoice } from "@/components/store/confirmation-shared";

export function customerSizeFormSaveState(order: CustomerOrder, choices: Array<CustomerSizeChoice | null>, picked: string[]) {
  const incomplete = choices.some((choice, index) => choice && !choice.variants.includes(picked[index] ?? ""));
  const unchanged = order.lines.every((line, index) => (picked[index] ?? "") === (line.variant ?? ""));
  const canSave = !incomplete && !unchanged;
  const wasMissing = choices.some((choice, index) => choice && !choice.variants.includes(order.lines[index]?.variant ?? ""));
  return { canSave, wasMissing };
}
