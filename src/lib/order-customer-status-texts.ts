import type { OrderStatus } from "@/lib/demo-data";
/** Textos fijos por estado: no llevan motivo del comercio. */
export const CUSTOMER_STATUS_FIXED: Partial<Record<OrderStatus, string>> = {
  pendiente_confirmacion: "Quedó pendiente de confirmación. La tienda revisará la dirección antes de despachar. No hay guía ni fecha de entrega. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda. Si ya no lo quieres, cancélalo al consultar el pedido.",
  confirmado: "La tienda confirmó el pedido. Todavía no hay guía ni fecha de entrega. El despacho se prepara con la tienda. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.",
  en_preparacion: "La tienda está preparando el pedido. Todavía no hay guía ni fecha de entrega. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.",
  en_transporte: "La tienda anotó el despacho. Sin guía ni una fecha exacta de llegada. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.",
};
export const CUSTOMER_STATUS_DELIVERED = {
  collected: "La tienda marcó el pedido como entregado y anotó el cobro contra entrega. Nadie lo cobró en esta tienda. El total guardado no cambió. Sin guía publicada aquí.",
  open: "La tienda marcó el pedido como entregado. El cobro contra entrega todavía no está anotado. Nadie cobra en la tienda. El total guardado no cambió. Sin guía publicada aquí.",
};
