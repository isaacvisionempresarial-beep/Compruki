import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { buildCheckoutHandoff } from "@/components/store/use-checkout-screen-derived-handoff";
import { buildCheckoutRowsPayload } from "@/components/store/use-checkout-screen-derived-rows";

export function buildCheckoutDerived({
  products,
  lines,
  idempotencyKey,
  customerName,
  phone,
  documentId,
  city,
  department,
  address,
  reference,
  accepted,
}: {
  products: PublicProduct[];
  lines: CartLine[];
  idempotencyKey: string;
  customerName: string;
  phone: string;
  documentId: string;
  city: string;
  department: string;
  address: string;
  reference: string;
  accepted: boolean;
}) {
  const { payable, total, payload, blocked, canConfirm } = buildCheckoutRowsPayload({
    products,
    lines,
    idempotencyKey,
    customerName,
    phone,
    documentId,
    city,
    department,
    address,
    reference,
    accepted,
  });
  const handoff = buildCheckoutHandoff({
    canConfirm,
    customerName,
    phone,
    documentId,
    city,
    department,
    address,
    reference,
    payable,
    total,
  });

  return { payable, total, payload, blocked, canConfirm, handoff };
}
