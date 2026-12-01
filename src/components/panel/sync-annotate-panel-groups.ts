import {
  awaitsDropiNumber,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  type StoreOrder,
} from "@/lib/store-order";

export function syncAnnotateGroups(orders: StoreOrder[]) {
  return [
    {
      id: "sync-crear",
      title: "Falta número Dropi",
      hint: "Confirmados, en preparación o en transporte. Un confirmado no pasa a preparación hasta anotarlo. El total guardado no cambia.",
      empty: "No hay pedidos de esa etapa sin número.",
      rows: orders.filter(awaitsDropiNumber),
      warning: (order: StoreOrder) =>
        order.status === "confirmado" ? "Sin número no pasa a preparación." : "Falta el número de Dropi.",
      cta: "Anotar número",
    },
    {
      id: "sync-incidencia",
      title: "Incidencia sin número",
      hint: "Anotar el número no resuelve la incidencia. El total guardado no cambia.",
      empty: "No hay incidencias sin ese número.",
      rows: orders.filter(needsIncidenceDropiNumber),
      warning: () => "Falta el número.",
      cta: "Anotar número",
    },
    {
      id: "sync-cerrado",
      title: "Entregado o devuelto sin número",
      hint: "Ya salieron. Anotar el número no crea otro pedido. El total guardado no cambia.",
      empty: "No hay entregados ni devueltos sin ese número.",
      rows: orders.filter((order) => needsClosedDropiNumber(order) && !awaitsDropiNumber(order)),
      warning: () => "Falta el número.",
      cta: "Anotar número",
    },
  ];
}
