import type { OrderStatus } from "@/lib/demo-data";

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
