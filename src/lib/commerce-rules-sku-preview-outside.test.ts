import { describe, expect, it } from "vitest";
import { skuCostPreviewNote } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("skuCostPreviewNote fuera del período", () => {
    const previewGuide = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };
    const lines = [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 50_000, unitShipping: 8_000, unitCommissions: 2_000 }];
    const confirmed = (number: string) => order({ number, status: "confirmado" });
    expect(skuCostPreviewNote([confirmed("P-2070")], "SKU-1", previewGuide, "este período")).not.toContain("Fuera de este período");
    const outsidePreview = skuCostPreviewNote([confirmed("P-2070")], "SKU-1", previewGuide, "este período", [
      confirmed("P-2080"),
      order({ number: "P-2081", status: "cancelado" }),
    ]);
    expect(outsidePreview).toContain("Fuera de este período");
    expect(outsidePreview).toContain("el margen estimado de P-2080 pasa de $30.000 a $20.000");
    expect(outsidePreview).toContain("La ficha también copia esos pedidos");
    expect(outsidePreview).not.toContain("P-2081");
    expect(outsidePreview).not.toContain("3001234567");
    expect(outsidePreview).not.toContain("Calle 10");
    const inside = [order({ number: "P-2074", status: "confirmado", lines })];
    const onlyOutside = skuCostPreviewNote(inside, "SKU-1", previewGuide, "este período", [confirmed("P-2080")]);
    expect(onlyOutside).toContain("P-2080");
    expect(onlyOutside).not.toContain("P-2074");
    expect(onlyOutside).not.toContain("3001234567");
    expect(skuCostPreviewNote(inside, "SKU-1", previewGuide)).toBe("");
  });
});
