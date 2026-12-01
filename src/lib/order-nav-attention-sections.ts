import type { OrderDetailSectionId } from "@/lib/order-nav-sections";

export const SECTION_BY_QUEUE: Record<string, OrderDetailSectionId> = {
  "cola-preparacion": "pedido-preparar",
  "cola-motivo": "pedido-avisos",
  "cola-devolucion": "pedido-avisos",
  "cola-aviso": "pedido-avisos",
  "cola-aviso-comprador": "pedido-entrega",
  "cola-resolver": "pedido-posventa",
  "cola-talla": "pedido-productos",
  "cola-departamento": "pedido-entrega",
  "cola-departamento-cerrado": "pedido-entrega",
  "cola-despacho": "pedido-herramientas",
  "cola-entrega": "pedido-herramientas",
  "cola-cobro": "pedido-herramientas",
  "cola-flete-devolucion": "pedido-herramientas",
  "cola-costo": "pedido-herramientas",
  "cola-costo-hoy": "pedido-herramientas",
  "cola-confirmar": "pedido-herramientas",
};
