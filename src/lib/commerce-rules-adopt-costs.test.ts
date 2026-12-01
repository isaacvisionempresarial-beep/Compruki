import { describe, expect, it } from "vitest";
import { adoptCatalogCosts, adoptSkuCosts } from "@/lib/store-order";
import { buildAdoptCostsCase } from "@/lib/commerce-rules-adopt-costs-case";

describe("precio de la ficha", () => {
  it("adoptCatalogCosts y adoptSkuCosts", () => {
    const {
      current,
      bare,
      sameCosts,
      skuGuide,
      replaced,
      filled,
      skuReplaced,
      onlySku,
      priceKept,
    } = buildAdoptCostsCase();
    expect(adoptCatalogCosts(current, sameCosts).mode).toBe("igual");
    expect(replaced.mode).toBe("reemplazar");
    expect(replaced.lines[0]?.unitCost).toBe(50_000);
    expect(replaced.lines[0]?.unitPrice).toBe(80_000);
    expect(replaced.error).toBeNull();
    expect(filled.mode).toBe("anotar");
    expect(filled.lines[0]?.unitCost).toBe(50_000);
    expect(filled.lines[0]?.unitPrice).toBe(80_000);
    expect(adoptCatalogCosts(bare, []).error).toContain("ya no tiene");
    expect(adoptCatalogCosts(current, []).mode).toBe("igual");
    expect(skuReplaced.mode).toBe("reemplazar");
    expect(skuReplaced.total).toBe(80_000);
    expect(skuReplaced.lines[0].unitPrice).toBe(80_000);
    expect(skuReplaced.lines[0].unitCost).toBe(50_000);
    expect(adoptSkuCosts(current, "SKU-1", { sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }).mode).toBe("igual");
    expect(adoptSkuCosts(bare, "SKU-1", skuGuide).mode).toBe("igual");
    expect(onlySku.lines[0].unitShipping).toBe(9_000);
    expect(onlySku.lines[0].unitPrice).toBe(80_000);
    expect(onlySku.lines[1].unitCost).toBe(1_000);
    expect(onlySku.total).toBe(80_000);
    expect(priceKept.mode).toBe("igual");
    expect(priceKept.lines[0].unitPrice).toBe(90_000);
    expect(adoptSkuCosts(current, "SKU-1", undefined).error).toContain("ya no tiene");
  });
});
