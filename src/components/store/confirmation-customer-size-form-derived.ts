import { type CustomerOrder } from "@/lib/store-order";
import { type CustomerSizeChoice } from "@/components/store/confirmation-shared";
import {
  customerSizeFormLabels,
  customerSizeFormPreview,
  customerSizeFormSaveState,
} from "@/components/store/confirmation-customer-size-form-shared";

export function customerSizeFormDerived(
  order: CustomerOrder,
  choices: Array<CustomerSizeChoice | null>,
  picked: string[],
) {
  const { onlySize, onlyFit, saveLabel, hint } = customerSizeFormLabels(choices);
  const { canSave, wasMissing } = customerSizeFormSaveState(order, choices, picked);
  const preview = customerSizeFormPreview(order, choices, picked, canSave, onlySize, onlyFit, wasMissing);
  return { saveLabel, hint, canSave, preview };
}
