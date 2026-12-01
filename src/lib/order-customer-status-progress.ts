import type { OrderStatus } from "@/lib/demo-data";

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
