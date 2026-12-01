import { listProducts } from "@/server/catalog-store";
import type { PriceScenario, ProductScenarios } from "@/server/agent-tools-margin-types";
import { breakdown, rate } from "@/server/agent-tools-margin-helpers";

/** AG-04 · calculate_margin — solo cifras del catálogo. */
export async function calculateMargin(sku?: string) {
  const rows = (await listProducts()).map(breakdown);
  return sku ? rows.filter((row) => row.sku === sku.trim().toUpperCase()) : rows;
}

/** AG-04 · compare_price_scenarios — ±10 % sobre el precio actual. */
export async function comparePriceScenarios(sku?: string): Promise<ProductScenarios[]> {
  const products = await listProducts();
  const selected = sku ? products.filter((product) => product.sku === sku.trim().toUpperCase()) : products;
  return selected.map((product) => {
    const base = breakdown(product), down = Math.max(0, Math.round(product.price * 0.9)), up = Math.round(product.price * 1.1);
    const margin = (price: number) => price - product.cost - product.shipping - product.commissions;
    const at = (price: number, label: string): PriceScenario => ({ label, price, margin: margin(price), marginRate: rate(margin(price), price) });
    return { sku: product.sku, title: product.title, base, scenarios: [at(down, "Precio −10 %"), at(product.price, "Precio actual"), at(up, "Precio +10 %")] };
  });
}
