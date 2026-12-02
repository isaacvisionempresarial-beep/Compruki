import { readyToPrepare, type StoreOrder } from "@/lib/store-order";
export function localChecklistClosing(order: StoreOrder, blockers: string[]): string {
  if (readyToPrepare(order) && blockers.length === 0) return "Listo para pasar a preparación a mano. Generar este paquete no cambia el estado ni crea el pedido en el proveedor.";
  return blockers.length > 0 ? "Hay bloqueos: resuélvelos antes de marcar preparación." : "Revisa el estado y la entrega; este paquete es solo borrador interno.";
}
