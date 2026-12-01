export const REFERENCE_DATE = "2026-11-02";
export const REFERENCE_LABEL = "2 de noviembre de 2026";

export type OrderStatus =
  | "pendiente_confirmacion"
  | "confirmado"
  | "en_preparacion"
  | "en_transporte"
  | "entregado"
  | "devuelto"
  | "incidencia"
  | "cancelado";

export const STATUS_LABEL: Record<OrderStatus, string> = {
  pendiente_confirmacion: "Pendiente de confirmación",
  confirmado: "Confirmado",
  en_preparacion: "En preparación",
  en_transporte: "En transporte",
  entregado: "Entregado",
  devuelto: "Devuelto",
  incidencia: "Incidencia",
  cancelado: "Cancelado",
};

export const STATUS_SEQUENCE: OrderStatus[] = [
  "pendiente_confirmacion",
  "confirmado",
  "en_preparacion",
  "en_transporte",
  "entregado",
  "devuelto",
  "incidencia",
  "cancelado",
];

export type Period = "hoy" | "7d" | "30d";

export const PERIODS: { id: Period; label: string }[] = [
  { id: "hoy", label: "Hoy" },
  { id: "7d", label: "7 días" },
  { id: "30d", label: "30 días" },
];
