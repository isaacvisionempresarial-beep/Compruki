import { listProducts } from "@/server/catalog-store";
import type { PriceScenario, ProductScenarios } from "@/server/agent-tools-margin-types";
import { breakdown, rate } from "@/server/agent-tools-margin-helpers";

/** AG-04 · calculate_margin — solo cifras del catálogo. */
export async function calculateMargin(sku?: string) {
  const products = await listProducts();
  const rows = products.map(breakdown);
  if (!sku) return rows;
  const needle = sku.trim().toUpperCase();
  return rows.filter((row) => row.sku === needle);
}

/** AG-04 · compare_price_scenarios — ±10 % sobre el precio actual. */
export async function comparePriceScenarios(sku?: string): Promise<ProductScenarios[]> {
  const products = await listProducts();
  const selected = sku ? products.filter((product) => product.sku === sku.trim().toUpperCase()) : products;

  return selected.map((product) => {
    const base = breakdown(product);
    const down = Math.max(0, Math.round(product.price * 0.9));
    const up = Math.round(product.price * 1.1);
    const at = (price: number, label: string): PriceScenario => {
      const margin = price - product.cost - product.shipping - product.commissions;
      return { label, price, margin, marginRate: rate(margin, price) };
    };
    return {
      sku: product.sku,
      title: product.title,
      base,
      scenarios: [at(down, "Precio −10 %"), at(product.price, "Precio actual"), at(up, "Precio +10 %")],
    };
  });
}
