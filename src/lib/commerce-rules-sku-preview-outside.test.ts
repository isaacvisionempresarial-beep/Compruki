import { describe, expect, it } from "vitest";
import { skuCostPreviewNote } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("skuCostPreviewNote fuera del período", () => {
    const previewGuide = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };
    const lines = [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 50_000, unitShipping: 8_000, unitCommissions: 2_000 }];
    const confirmed = (number: string) => order({ number, status: "confirmado" });
    expect(skuCostPreviewNote([confirmed("P-2070")], "SKU-1", previewGuide, "este período")).not.toContain("Fuera de este período");
    const outsidePreview = skuCostPreviewNote([confirmed("P-2070")], "SKU-1", previewGuide, "este período", [confirmed("P-2080"), order({ number: "P-2081", status: "cancelado" })]);
    for (const text of ["Fuera de este período", "el margen estimado de P-2080 pasa de $30.000 a $20.000", "La ficha también copia esos pedidos"]) expect(outsidePreview).toContain(text);
    for (const text of ["P-2081", "3001234567", "Calle 10"]) expect(outsidePreview).not.toContain(text);
    const inside = [order({ number: "P-2074", status: "confirmado", lines })];
    const onlyOutside = skuCostPreviewNote(inside, "SKU-1", previewGuide, "este período", [confirmed("P-2080")]);
    expect(onlyOutside).toContain("P-2080");
    for (const text of ["P-2074", "3001234567"]) expect(onlyOutside).not.toContain(text);
    expect(skuCostPreviewNote(inside, "SKU-1", previewGuide)).toBe("");
  });
});
