import { bogotaNow } from "@/lib/catalog";
import {
  adoptCatalogCosts,
  adoptSkuCosts,
  catalogCostSummary,
  skuCostScope,
  type StoreOrder,
} from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

export async function applyCatalogCosts(id: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null, saved: false };

  const products = await listProducts();
  const adopted = adoptCatalogCosts(
    current,
    products.map((product) => ({
      sku: product.sku,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    })),
  );
  if (adopted.error) return { error: adopted.error, order: null, saved: false };
  if (adopted.mode === "igual") return { error: null, order: current, saved: false };

  const order: StoreOrder = {
    ...current,
    lines: adopted.lines,
    total: current.total,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: catalogCostSummary(adopted.mode, current, adopted.lines),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order, saved: true };
}

export async function applySkuCatalogCosts(sku: string, actorName: string, scope: "cuentan" | "fuera") {
  const needle = sku.trim().toUpperCase();
  if (scope !== "cuentan" && scope !== "fuera") return { error: "Elige si copias los que ya cuentan o los que siguen fuera.", saved: 0 };
  if (!needle) return { error: "Falta el SKU.", saved: 0 };
  const product = (await listProducts()).find((item) => item.sku === needle);
  if (!product) return { error: "No encontré esa ficha.", saved: 0 };
  const guide = { sku: product.sku, cost: product.cost, shipping: product.shipping, commissions: product.commissions };
  const orders = await readOrders();
  const plans = orders.map((current) => ({ current, adopted: adoptSkuCosts(current, needle, guide) }));
  const blocked = plans.find((plan) => plan.adopted.error);
  if (blocked?.adopted.error) return { error: blocked.adopted.error, saved: 0 };
  let saved = 0;
  const next = plans.map(({ current, adopted }) => {
    if (adopted.mode !== "reemplazar" || skuCostScope(current.status) !== scope) return current;
    saved += 1;
    const summary =
      scope === "cuentan"
        ? "Desde la ficha, reemplazó el costo guardado con las cifras de hoy en un pedido que ya cuenta. El precio del pedido no cambió. El total guardado no cambió. No es dinero cobrado."
        : "Desde la ficha, reemplazó el costo guardado con las cifras de hoy. El pedido sigue fuera de la cuenta. El precio no cambió. El total guardado no cambió. No es dinero cobrado.";
    return {
      ...current,
      lines: adopted.lines,
      total: current.total,
      history: [
        {
          id: newHistoryEventId(),
          at: bogotaNow(),
          actorName,
          summary,
        },
        ...current.history,
      ],
    };
  });
  if (saved === 0) return { error: null, saved: 0 };
  await writeOrders(next);
  return { error: null, saved };
}