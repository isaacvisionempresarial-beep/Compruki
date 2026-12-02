import { listProducts } from "@/server/catalog-store";
import type { ProductScenarios } from "@/server/agent-tools-margin-types";
import { breakdown } from "@/server/agent-tools-margin-helpers";
import { priceScenariosFor } from "@/server/agent-tools-margin-scenarios-at";
export async function calculateMargin(sku?: string) { const rows = (await listProducts()).map(breakdown); return sku ? rows.filter((row) => row.sku === sku.trim().toUpperCase()) : rows; }
export async function comparePriceScenarios(sku?: string): Promise<ProductScenarios[]> { const products = await listProducts(); return (sku ? products.filter((product) => product.sku === sku.trim().toUpperCase()) : products).map(priceScenariosFor); }
