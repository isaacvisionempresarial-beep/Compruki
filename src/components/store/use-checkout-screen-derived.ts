import { buildCheckoutHandoff } from "@/components/store/use-checkout-screen-derived-handoff";
import type { CheckoutDerivedInput } from "@/components/store/use-checkout-screen-derived-input";
import { buildCheckoutRowsPayload } from "@/components/store/use-checkout-screen-derived-rows";

export function buildCheckoutDerived(input: CheckoutDerivedInput) {
  const { payable, total, payload, blocked, canConfirm } = buildCheckoutRowsPayload(input);
  const handoff = buildCheckoutHandoff({
    canConfirm,
    customerName: input.customerName,
    phone: input.phone,
    documentId: input.documentId,
    city: input.city,
    department: input.department,
    address: input.address,
    reference: input.reference,
    payable,
    total,
  });

  return { payable, total, payload, blocked, canConfirm, handoff };
}
