import { canEditLines, type StoreOrder } from "@/lib/store-order";

export function addOrderLineGuard(current: StoreOrder, quantity: number): string | null {
  if (!canEditLines(current)) return "Solo puedes agregar un producto mientras el pedido está pendiente de confirmación.";
  if (current.lines.length >= 20) return "El pedido ya tiene el máximo de productos.";
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) return "Cada producto puede pedirse de 1 a 5 unidades.";
  return null;
}
