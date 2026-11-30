/** Textos y vista pública del pedido para el comprador. */
import { variantFits, type SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import { cancelledByCustomer } from "@/lib/order-flags";

export type CustomerOrderLine = {
  sku: string;
  title: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeKind?: SizeKind;
};

export type CustomerOrder = {
  id: string;
  number: string;
  status: OrderStatus;
  createdAt: string;
  customerName: string;
  phone: string;
  document: string;
  city: string;
  department: string;
  address: string;
  reference: string;
  customerReason: string;
  buyerNote: string;
  cancelledByCustomer: boolean;
  collected: boolean;
  lines: CustomerOrderLine[];
  total: number;
  payment: "contra_entrega";
};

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

export type CustomerStep = { label: string; state: "hecho" | "ahora" | "despues" };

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

export function customerProgressNote(status: OrderStatus, collected = false) {
  switch (status) {
    case "pendiente_confirmacion":
      return "No hay guía ni fecha. Pagas al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
    case "confirmado":
    case "en_preparacion":
      return "Todavía no hay guía ni fecha. El despacho se prepara con la tienda. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.";
    case "en_transporte":
      return "Sin guía ni una fecha exacta de llegada. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.";
    case "entregado":
      return collected
        ? "La tienda anotó el cobro contra entrega. Nadie lo cobró en esta tienda. El total guardado no cambió. Sin guía publicada aquí."
        : "El cobro contra entrega todavía no está anotado. Nadie cobra en la tienda. El total guardado no cambió. Sin guía publicada aquí.";
    default:
      return "";
  }
}

export function customerStatusNote(status: OrderStatus, reason = "", byCustomer = false, collected = false) {
  const spoken = reason.trim().replace(/\s+/g, " ");
  const detail = spoken ? (/[.!?]$/.test(spoken) ? spoken : `${spoken}.`) : "";
  switch (status) {
    case "pendiente_confirmacion":
      return "Quedó pendiente de confirmación. La tienda revisará la dirección antes de despachar. No hay guía ni fecha de entrega. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda. Si ya no lo quieres, cancélalo al consultar el pedido.";
    case "confirmado":
      return "La tienda confirmó el pedido. Todavía no hay guía ni fecha de entrega. El despacho se prepara con la tienda. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.";
    case "en_preparacion":
      return "La tienda está preparando el pedido. Todavía no hay guía ni fecha de entrega. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.";
    case "en_transporte":
      return "La tienda anotó el despacho. Sin guía ni una fecha exacta de llegada. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.";
    case "entregado":
      return collected
        ? "La tienda marcó el pedido como entregado y anotó el cobro contra entrega. Nadie lo cobró en esta tienda. El total guardado no cambió. Sin guía publicada aquí."
        : "La tienda marcó el pedido como entregado. El cobro contra entrega todavía no está anotado. Nadie cobra en la tienda. El total guardado no cambió. Sin guía publicada aquí.";
    case "incidencia":
      return detail
        ? `La tienda marcó una incidencia: ${detail} El pedido no sigue su curso hasta que lo resuelva. Mientras dure, no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.`
        : "La tienda marcó una incidencia. El pedido no sigue su curso hasta que lo resuelva. Mientras dure, no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
    case "cancelado":
      if (byCustomer) {
        return detail
          ? `Cancelaste este pedido: ${detail} No se va a despachar. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.`
          : "Cancelaste este pedido. No se va a despachar. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
      }
      return detail
        ? `La tienda canceló este pedido: ${detail} No se va a despachar. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.`
        : "La tienda canceló este pedido. No se va a despachar. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
    case "devuelto":
      return detail
        ? `La tienda registró la devolución de este pedido: ${detail} Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.`
        : "La tienda registró la devolución de este pedido. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
    default:
      return "La tienda está revisando este pedido. No hay guía ni fecha de entrega. Nadie cobra en la tienda.";
  }
}

export function customerMessage(order: {
  number: string;
  customerName: string;
  status: OrderStatus;
  collected: boolean;
  customerReason?: string;
  history?: Array<{ summary: string }>;
}) {
  const first = order.customerName.trim().split(/\s+/)[0] ?? "";
  const hello = first.length >= 2 ? `Hola ${first}.` : "Hola.";
  return `${hello} Tu pedido ${order.number}: ${customerStatusNote(order.status, order.customerReason ?? "", cancelledByCustomer(order), order.collected)}`;
}

export function whatsAppHref(phone: string, text: string) {
  if (!/^3\d{9}$/.test(phone)) return null;
  return `https://wa.me/57${phone}?text=${encodeURIComponent(text)}`;
}

/** Texto manual wa.me del comprador hacia la tienda (Compruki no envía). */
export function orderWhatsAppText(orderNumber: string, storeName: string) {
  const name = storeName.trim() || "la tienda";
  return `Hola. Escribo por mi pedido ${orderNumber} en ${name}.`;
}

export function toCustomerOrder(order: {
  id: string;
  number: string;
  status: OrderStatus;
  createdAt: string;
  customerName: string;
  phone: string;
  document?: string;
  city: string;
  department?: string;
  address: string;
  reference: string;
  customerReason?: string;
  buyerNote?: string;
  collected: boolean;
  history?: Array<{ summary: string }>;
  lines: CustomerOrderLine[];
  total: number;
  payment: "contra_entrega";
}): CustomerOrder {
  return {
    id: order.id,
    number: order.number,
    status: order.status,
    createdAt: order.createdAt,
    customerName: order.customerName,
    phone: order.phone,
    document: order.document ?? "",
    city: order.city,
    department: order.department?.trim() ?? "",
    address: order.address,
    reference: order.reference,
    customerReason: order.customerReason?.trim() ?? "",
    buyerNote: order.buyerNote?.trim() ?? "",
    cancelledByCustomer: cancelledByCustomer(order),
    collected: order.collected,
    lines: order.lines.map((line) => ({
      sku: line.sku,
      title: line.title,
      unitPrice: line.unitPrice,
      quantity: line.quantity,
      variant: line.variant,
      ...(line.sizeKind ? { sizeKind: line.sizeKind } : {}),
    })),
    total: order.total,
    payment: order.payment,
  };
}
