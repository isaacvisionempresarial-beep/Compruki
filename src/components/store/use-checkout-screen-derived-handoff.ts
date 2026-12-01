import type { PublicProduct } from "@/server/catalog-store";
import {
  customerDeliveryPreviewText,
  normalizePhone,
} from "@/lib/store-order";
import type { CartLine } from "@/components/store/cart-state";
import { checkoutHandoffLines } from "@/components/store/use-checkout-screen-derived-handoff-lines";

export function buildCheckoutHandoff({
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
}: {
  canConfirm: boolean;
  customerName: string;
  phone: string;
  documentId: string;
  city: string;
  department: string;
  address: string;
  reference: string;
  payable: Array<{ line: CartLine; product: PublicProduct | null }>;
  total: number;
}) {
  if (!canConfirm) return null;
  return customerDeliveryPreviewText({
    number: "sin número",
    customerName: customerName.trim(),
    phone: normalizePhone(phone),
    document: documentId.trim() || undefined,
    department: department.trim().replace(/\s+/g, " "),
    city: city.trim(),
    address: address.trim(),
    reference: reference.trim(),
    lines: checkoutHandoffLines(payable),
    total,
  });
}
