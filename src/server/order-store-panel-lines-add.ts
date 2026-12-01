import { variantFits } from "@/lib/catalog";
import { canEditLines } from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { readOrders, writeOrders } from "@/server/order-store-io";
import { buildAddedOrderLine } from "@/server/order-store-panel-lines-add-build";

export async function addOrderLine(id: string, input: { sku: string; variant: string; quantity: number }, actorName: string) {
  const fail = (error: string) => ({ error, order: null });
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return fail("No encontré ese pedido.");
  if (!canEditLines(current)) return fail("Solo puedes agregar un producto mientras el pedido está pendiente de confirmación.");
  if (current.lines.length >= 20) return fail("El pedido ya tiene el máximo de productos.");
  if (!Number.isInteger(input.quantity) || input.quantity < 1 || input.quantity > 5) {
    return fail("Cada producto puede pedirse de 1 a 5 unidades.");
  }
  const sku = input.sku.trim().toUpperCase();
  if (!sku) return fail("Elige un producto.");
  const product = (await listProducts()).find((item) => item.sku === sku);
  const variant = input.variant.trim();
  if (!product || !product.published || !product.available) {
    return fail("Ese producto no se puede agregar. Tiene que estar publicado y disponible.");
  }
  if (!variantFits(product.variants, variant)) return fail(product.sizeKind === "tamano" ? "Elige el tamaño." : "Elige la talla.");
  if (current.lines.some((line) => line.sku === product.sku && (line.variant ?? "") === variant)) {
    return fail("Ese producto ya está en el pedido. Cambia la cantidad.");
  }
  const order = buildAddedOrderLine(current, product, input, actorName);
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}
