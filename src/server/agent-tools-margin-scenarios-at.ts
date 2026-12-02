import type { CatalogProduct } from "@/lib/catalog";
import type { PriceScenario, ProductScenarios } from "@/server/agent-tools-margin-types";
import { breakdown, rate } from "@/server/agent-tools-margin-helpers";

/** Producto con escenarios −10 % / actual / +10 %. */
export function priceScenariosFor(product: CatalogProduct): ProductScenarios {
  const base = breakdown(product), down = Math.max(0, Math.round(product.price * 0.9)), up = Math.round(product.price * 1.1);
  const margin = (price: number) => price - product.cost - product.shipping - product.commissions;
  const at = (price: number, label: string): PriceScenario => ({ label, price, margin: margin(price), marginRate: rate(margin(price), price) });
  return { sku: product.sku, title: product.title, base, scenarios: [at(down, "Precio −10 %"), at(product.price, "Precio actual"), at(up, "Precio +10 %")] };
}
