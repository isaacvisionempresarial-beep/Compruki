import type { PublicProduct } from "@/server/catalog-store";
import { variantFits } from "@/lib/catalog";
import {
  customerDeliveryPreviewText,
  normalizePhone,
  orderTotal,
  validateCheckout,
} from "@/lib/store-order";
import type { CartLine } from "@/components/store/cart-state";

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
  const rows = lines.map((line) => ({
    line,
    product: products.find((item) => item.sku === line.sku) ?? null,
  }));
  const payable = rows.filter(
    (row) => row.product?.available && variantFits(row.product.variants, row.line.variant),
  );
  const total = orderTotal(
    payable.map((row) => ({ unitPrice: row.product?.price ?? 0, quantity: row.line.quantity })),
  );
  const payload = payable.map((row) => ({
    sku: row.line.sku,
    quantity: row.line.quantity,
    variant: row.line.variant,
  }));
  const blocked = rows.some((row) => !payable.includes(row));
  const checkoutError = validateCheckout({
    idempotencyKey,
    customerName,
    phone,
    document: documentId,
    city,
    department,
    address,
    reference,
    accepted,
    lines: payload,
  });
  const canConfirm = !checkoutError;
  const handoff = canConfirm
    ? customerDeliveryPreviewText({
        number: "sin número",
        customerName: customerName.trim(),
        phone: normalizePhone(phone),
        document: documentId.trim() || undefined,
        department: department.trim().replace(/\s+/g, " "),
        city: city.trim(),
        address: address.trim(),
        reference: reference.trim(),
        lines: payable.map(({ line, product }) => ({
          sku: line.sku,
          title: product?.title ?? line.sku,
          variant: line.variant,
          sizeKind: line.sizeKind ?? product?.sizeKind ?? undefined,
          unitPrice: product?.price ?? 0,
          quantity: line.quantity,
        })),
        total,
      })
    : null;

  return { payable, total, payload, blocked, canConfirm, handoff };
}
