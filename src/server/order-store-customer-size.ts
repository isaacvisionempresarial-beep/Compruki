import { canEditLines } from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { readOrders, writeOrders } from "@/server/order-store-io";
import { applyCustomerSizeDrafts } from "@/server/order-store-customer-size-apply";

export async function chooseSizeByCustomer(
  id: string,
  token: string,
  drafts: Array<{ sku: string; variant: string; nextVariant: string }>,
) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current || !token || current.viewToken !== token) {
    return { error: "No encontré ese pedido.", order: null, saved: false };
  }
  if (!canEditLines(current)) {
    return {
      error: "La tienda ya está atendiendo este pedido. Para cambiar la talla o el tamaño, escríbele.",
      order: null,
      saved: false,
    };
  }
  if (drafts.length !== current.lines.length) {
    return { error: "Un producto del pedido ya no coincide.", order: null, saved: false };
  }

  const products = (await listProducts()).filter((product) => product.published);
  const applied = applyCustomerSizeDrafts(current, drafts, products);
  if (applied.error) return { error: applied.error, order: null, saved: false };
  if (!applied.saved) return { error: null, order: current, saved: false };

  await writeOrders(orders.map((item) => (item.id === id ? applied.order : item)));
  return { error: null, order: applied.order, saved: true };
}
