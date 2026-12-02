import type { StoreOrder } from "@/lib/store-order";
import { listOrders } from "@/server/order-store";
/** Busca un pedido por número (acepta el número codificado en la URL). */
export async function findOrderByNumber(orderNumber: string): Promise<StoreOrder | null> {
  const needle = orderNumber.trim();
  if (!needle) return null;
  return (await listOrders()).find((item) => item.number === needle || item.number === decodeURIComponent(needle)) ?? null;
}
