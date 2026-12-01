import { describe, expect, it } from "vitest";
import { buildSkuGroupsCase } from "@/lib/commerce-rules-sku-groups-fixtures";

describe("precio de la ficha", () => {
  it("catalogDriftText grupos y scope", () => {
    const c = buildSkuGroupsCase();
    expect(c.copied).toContain("Faja (SKU-1)");
    expect(c.copied).toContain("1 pedido guardó $80.000");
    expect(c.copied).toContain("P-2045 sigue pendiente");
    expect(c.copied).toContain("no reescribe los pedidos");
    expect(c.copied).not.toContain("3001234567");
    expect(c.copied).not.toContain("Calle 10");
    expect(c.samePrice).toBe("");
  });
});
