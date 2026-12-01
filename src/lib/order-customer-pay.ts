/** Pagos, validación y pasos de seguimiento del comprador. */
import type { OrderStatus } from "@/lib/demo-data";
import type { CustomerStep } from "@/lib/order-customer-types";

export {
  payableTotalLabel,
  customerPayLine,
  validateBuyerNote,
  validateCustomerReason,
} from "@/lib/order-customer-pay-copy";
export { customerSizeHoldNote } from "@/lib/order-customer-pay-size-hold";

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
