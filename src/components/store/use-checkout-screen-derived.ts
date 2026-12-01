import type { PublicProduct } from "@/server/catalog-store";
import { variantFits } from "@/lib/catalog";
import { orderTotal, validateCheckout } from "@/lib/store-order";
import type { CartLine } from "@/components/store/cart-state";
import { buildCheckoutHandoff } from "@/components/store/use-checkout-screen-derived-handoff";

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
