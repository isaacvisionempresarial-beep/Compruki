import { saveOrderCustomerReason } from "@/server/order-store-panel-status-reasons-save";

export async function saveIncidenceReason(id: string, rawReason: string, actorName: string) {
  return saveOrderCustomerReason(id, rawReason, actorName, {
    expectedStatus: "incidencia",
    wrongStatusError: "Este pedido no está en incidencia.",
    historySummary:
      "Anotó el motivo de la incidencia. El cliente lo ve en el pedido. Dropi no está conectado: no se entera desde aquí.",
  });
}

export async function saveReturnReason(id: string, rawReason: string, actorName: string) {
  return saveOrderCustomerReason(id, rawReason, actorName, {
    expectedStatus: "devuelto",
    wrongStatusError: "Este pedido no está devuelto.",
    historySummary:
      "Anotó el motivo de la devolución. El cliente lo ve en el pedido. Dropi no está conectado: no se entera desde aquí.",
  });
}
