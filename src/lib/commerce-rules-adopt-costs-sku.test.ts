import { describe, expect, it } from "vitest";
import { adoptSkuCosts } from "@/lib/store-order";
import { buildAdoptCostsCase } from "@/lib/commerce-rules-adopt-costs-case";

describe("precio de la ficha", () => {
  it("adoptSkuCosts", () => {
    const { current, bare, skuGuide, skuReplaced, onlySku, priceKept } = buildAdoptCostsCase();
    expect([skuReplaced.mode, skuReplaced.total, skuReplaced.lines[0].unitPrice, skuReplaced.lines[0].unitCost]).toEqual(["reemplazar", 80_000, 80_000, 50_000]);
    expect(adoptSkuCosts(current, "SKU-1", { sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }).mode).toBe("igual");
    expect(adoptSkuCosts(bare, "SKU-1", skuGuide).mode).toBe("igual");
    expect([onlySku.lines[0].unitShipping, onlySku.lines[0].unitPrice, onlySku.lines[1].unitCost, onlySku.total]).toEqual([9_000, 80_000, 1_000, 80_000]);
    expect([priceKept.mode, priceKept.lines[0].unitPrice]).toEqual(["igual", 90_000]);
    expect(adoptSkuCosts(current, "SKU-1", undefined).error).toContain("ya no tiene");
  });
});
