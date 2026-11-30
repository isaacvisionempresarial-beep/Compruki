/** Pagos, validación y pasos de seguimiento del comprador. */
import { variantFits, type SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import type { CustomerStep } from "@/lib/order-customer-types";

export function payableTotalLabel(status: OrderStatus) {
  if (status === "cancelado" || status === "devuelto" || status === "entregado" || status === "incidencia") {
    return "Total guardado";
  }
  return "Total al recibir";
}

export function customerPayLine(status: OrderStatus, collected = false) {
  if (status === "cancelado" || status === "devuelto") {
    return "Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió. ";
  }
  if (status === "entregado") {
    return collected
      ? "La tienda anotó el cobro contra entrega. Nadie lo cobró en esta tienda. El total guardado no cambió. "
      : "El cobro contra entrega todavía no está anotado. Nadie cobra en la tienda. El total guardado no cambió. ";
  }
  if (status === "incidencia") {
    return "Mientras dure, no se paga al recibir. Si continúa, pagas al recibir. Nadie cobra en la tienda. El total guardado no cambió. ";
  }
  if (
    status === "pendiente_confirmacion" ||
    status === "confirmado" ||
    status === "en_preparacion" ||
    status === "en_transporte"
  ) {
    return "Pagas al recibir. Nadie cobra en la tienda. El total guardado no cambió. ";
  }
  return "Pagas al recibir. Nadie cobra en la tienda. ";
}

export function validateBuyerNote(raw: string) {
  const value = raw.trim().replace(/\s+/g, " ");
  if (value.length > 160) return { value: null, error: "El aviso puede tener hasta 160 caracteres." };
  return { value, error: null as string | null };
}

export function validateCustomerReason(raw: string) {
  const value = raw.trim().replace(/\s+/g, " ");
  if (!value) return { value: null, error: "Escribe el motivo para el cliente, hasta 160 caracteres." };
  if (value.length > 160) return { value: null, error: "El motivo para el cliente puede tener hasta 160 caracteres." };
  return { value, error: null as string | null };
}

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