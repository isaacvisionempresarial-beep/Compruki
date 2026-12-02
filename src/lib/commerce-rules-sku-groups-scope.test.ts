import { describe, expect, it } from "vitest";
import { buildSkuGroupsCase } from "@/lib/commerce-rules-sku-groups-fixtures";

describe("precio de la ficha", () => {
  it("catalogDriftText grupos", () => {
    const c = buildSkuGroupsCase();
    expect(c.groups.counted).toEqual(["P-2060", "P-2061"]);
    expect(c.groups.collected).toEqual(["P-2061"]);
    expect(c.groups.outside).toEqual(["P-2062"]);
    expect(c.groupNote).toContain("P-2060 y P-2061 ya cuentan");
    expect(c.groupNote).toContain("P-2061 ya está cobrado");
    expect(c.groupNote).toContain("No es un cobro nuevo");
  });
});
