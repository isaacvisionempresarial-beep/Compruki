import { describe, expect, it } from "vitest";
import { adoptCatalogCosts, adoptSkuCosts } from "@/lib/store-order";
import { buildAdoptCostsCase } from "@/lib/commerce-rules-adopt-costs-case";

describe("precio de la ficha", () => {
  it("adoptCatalogCosts y adoptSkuCosts", () => {
    const { current, bare, sameCosts, skuGuide, replaced, filled, skuReplaced, onlySku, priceKept } = buildAdoptCostsCase();
    expect(adoptCatalogCosts(current, sameCosts).mode).toBe("igual");
    expect(replaced.mode).toBe("reemplazar");
    expect([replaced.lines[0]?.unitCost, replaced.lines[0]?.unitPrice]).toEqual([50_000, 80_000]);
    expect(replaced.error).toBeNull();
    expect(filled.mode).toBe("anotar");
    expect([filled.lines[0]?.unitCost, filled.lines[0]?.unitPrice]).toEqual([50_000, 80_000]);
    expect(adoptCatalogCosts(bare, []).error).toContain("ya no tiene");
    expect(adoptCatalogCosts(current, []).mode).toBe("igual");
    expect(skuReplaced.mode).toBe("reemplazar");
    expect([skuReplaced.total, skuReplaced.lines[0].unitPrice, skuReplaced.lines[0].unitCost]).toEqual([80_000, 80_000, 50_000]);
    expect(adoptSkuCosts(current, "SKU-1", { sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }).mode).toBe("igual");
    expect(adoptSkuCosts(bare, "SKU-1", skuGuide).mode).toBe("igual");
    expect([onlySku.lines[0].unitShipping, onlySku.lines[0].unitPrice, onlySku.lines[1].unitCost, onlySku.total]).toEqual([9_000, 80_000, 1_000, 80_000]);
    expect(priceKept.mode).toBe("igual");
    expect(priceKept.lines[0].unitPrice).toBe(90_000);
    expect(adoptSkuCosts(current, "SKU-1", undefined).error).toContain("ya no tiene");
  });
});
