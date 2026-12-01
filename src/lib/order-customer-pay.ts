/** Pagos, validación y pasos de seguimiento del comprador. */
import { variantFits, type SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import type { CustomerStep } from "@/lib/order-customer-types";

export {
  payableTotalLabel,
  customerPayLine,
  validateBuyerNote,
  validateCustomerReason,
} from "@/lib/order-customer-pay-copy";

const CUSTOMER_PATH: Array<{ status: OrderStatus; label: string }> = [
  { status: "pendiente_confirmacion", label: "Recibido" },
  { status: "confirmado", label: "Confirmado" },
  { status: "en_preparacion", label: "Preparación" },
  { status: "en_transporte", label: "Despacho" },
  { status: "entregado", label: "Entrega" },
];

export function customerSteps(status: OrderStatus): CustomerStep[] | null {
  const index = CUSTOMER_PATH.findIndex((step) => step.status === status);
  if (index < 0) return null;
  return CUSTOMER_PATH.map((step, position) => ({
    label: step.label,
    state: position < index ? "hecho" : position === index ? "ahora" : "despues",
  }));
}

export function customerSizeHoldNote(
  lines: Array<{ sku: string; variant?: string }>,
  guides: Array<{ sku: string; sizeKind?: SizeKind; variants: string[] }>,
) {
  const kinds = lines.flatMap((line) => {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!guide?.sizeKind || guide.variants.length === 0) return [];
    if (variantFits(guide.variants, line.variant ?? "")) return [];
    return [guide.sizeKind];
  });
  if (kinds.length === 0) return "";
  const noun = kinds.every((kind) => kind === "tamano")
    ? "el tamaño"
    : kinds.every((kind) => kind === "talla")
      ? "la talla"
      : "la talla o el tamaño";
  return `La tienda no confirma este pedido hasta que elijas ${noun}.`;
}
