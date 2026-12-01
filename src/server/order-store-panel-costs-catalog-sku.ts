import { adoptSkuCosts } from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { readOrders, writeOrders } from "@/server/order-store-io";
import { replaceSkuCostLines } from "@/server/order-store-panel-costs-catalog-sku-replace";

export async function applySkuCatalogCosts(sku: string, actorName: string, scope: "cuentan" | "fuera") {
  const needle = sku.trim().toUpperCase();
  if (scope !== "cuentan" && scope !== "fuera") return { error: "Elige si copias los que ya cuentan o los que siguen fuera.", saved: 0 };
  if (!needle) return { error: "Falta el SKU.", saved: 0 };
  const product = (await listProducts()).find((item) => item.sku === needle);
  if (!product) return { error: "No encontré esa ficha.", saved: 0 };

  const guide = { sku: product.sku, cost: product.cost, shipping: product.shipping, commissions: product.commissions };
  const plans = (await readOrders()).map((current) => ({ current, adopted: adoptSkuCosts(current, needle, guide) }));
  const blocked = plans.find((plan) => plan.adopted.error)?.adopted.error; if (blocked) return { error: blocked, saved: 0 };
  const { next, saved } = replaceSkuCostLines(plans, actorName, scope);
  if (saved > 0) await writeOrders(next);
  return { error: null, saved };
}
