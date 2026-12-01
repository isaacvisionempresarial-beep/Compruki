import { variantFits } from "@/lib/catalog";
import { canEditLines } from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { readOrders, writeOrders } from "@/server/order-store-io";
import { buildAddedOrderLine } from "@/server/order-store-panel-lines-add-build";

export async function addOrderLine(
  id: string,
  input: { sku: string; variant: string; quantity: number },
  actorName: string,
) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (!canEditLines(current)) {
    return { error: "Solo puedes agregar un producto mientras el pedido está pendiente de confirmación.", order: null };
  }
  if (current.lines.length >= 20) return { error: "El pedido ya tiene el máximo de productos.", order: null };
  if (!Number.isInteger(input.quantity) || input.quantity < 1 || input.quantity > 5) {
    return { error: "Cada producto puede pedirse de 1 a 5 unidades.", order: null };
  }

  const sku = input.sku.trim().toUpperCase();
  if (!sku) return { error: "Elige un producto.", order: null };
  const product = (await listProducts()).find((item) => item.sku === sku);
  const variant = input.variant.trim();
  if (!product || !product.published || !product.available) {
    return { error: "Ese producto no se puede agregar. Tiene que estar publicado y disponible.", order: null };
  }
  if (!variantFits(product.variants, variant)) {
    return { error: product.sizeKind === "tamano" ? "Elige el tamaño." : "Elige la talla.", order: null };
  }
  if (current.lines.some((line) => line.sku === product.sku && (line.variant ?? "") === variant)) {
    return { error: "Ese producto ya está en el pedido. Cambia la cantidad.", order: null };
  }

  const order = buildAddedOrderLine(current, product, input, actorName);
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}
