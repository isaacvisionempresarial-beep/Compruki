import { bogotaNow } from "@/lib/catalog";
import {
  needsClosedDepartment,
  validateDepartment,
  type StoreOrder,
} from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

export async function saveClosedDepartment(id: string, raw: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (current.department?.trim()) return { error: "Este pedido ya tiene departamento.", order: null };
  if (!needsClosedDepartment(current)) {
    return { error: "Este pedido todavía se corrige en la entrega.", order: null };
  }

  const departmentError = validateDepartment(raw, true);
  if (departmentError) return { error: departmentError, order: null };
  const department = raw.trim().replace(/\s+/g, " ");
  const order: StoreOrder = {
    ...current,
    department,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote("Anotó el departamento. El texto para Dropi lo lleva. El estado no cambia y Dropi no está conectado: no se entera desde aquí."),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}