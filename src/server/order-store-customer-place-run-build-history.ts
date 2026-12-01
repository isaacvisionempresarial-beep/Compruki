import { newHistoryEventId } from "@/server/order-store-io";

export function placedOrderHistory(customerName: string, createdAt: string, campaign: boolean) {
  return [
    {
      id: newHistoryEventId(),
      at: createdAt,
      actorName: customerName,
      summary: campaign
        ? "Dejó el pedido con su cuenta, pendiente de confirmación. Entró por el enlace de campaña. No es gasto publicitario. El total guardado es el precio publicado de ese momento. Nadie cobró aquí."
        : "Dejó el pedido con su cuenta, pendiente de confirmación. El total guardado es el precio publicado de ese momento. Nadie cobró aquí.",
    },
  ];
}
