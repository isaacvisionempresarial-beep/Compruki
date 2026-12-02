import { describe, expect, it } from "vitest";
import { adoptCatalogCosts } from "@/lib/store-order";
import { buildAdoptCostsCase } from "@/lib/commerce-rules-adopt-costs-case";

describe("precio de la ficha", () => {
  it("adoptCatalogCosts", () => {
    const { current, bare, sameCosts, replaced, filled } = buildAdoptCostsCase();
    expect(adoptCatalogCosts(current, sameCosts).mode).toBe("igual");
    expect([replaced.mode, replaced.lines[0]?.unitCost, replaced.lines[0]?.unitPrice, replaced.error]).toEqual(["reemplazar", 50_000, 80_000, null]);
    expect([filled.mode, filled.lines[0]?.unitCost, filled.lines[0]?.unitPrice]).toEqual(["anotar", 50_000, 80_000]);
    expect(adoptCatalogCosts(bare, []).error).toContain("ya no tiene");
    expect(adoptCatalogCosts(current, []).mode).toBe("igual");
  });
});
