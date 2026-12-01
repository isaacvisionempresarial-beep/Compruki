/** Tipos del catálogo de acciones del panel. */
import type { OrderStatus } from "@/lib/demo-data";

export type OrderAction =
  | "confirmar"
  | "preparar"
  | "despachar"
  | "entregar"
  | "cobrar"
  | "quitar_cobro"
  | "incidencia"
  | "cancelar"
  | "resolver"
  | "devolver";

export type ActionSpec = {
  id: OrderAction;
  label: string;
  tone: "primary" | "quiet" | "danger";
  summary: string;
  status?: OrderStatus;
  collected?: boolean;
};

export type ActionOrder = {
  status: OrderStatus;
  collected: boolean;
  providerRef?: string;
  customerReason?: string;
};