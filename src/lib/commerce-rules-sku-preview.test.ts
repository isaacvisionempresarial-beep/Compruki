import { describe, expect, it } from "vitest";
import { skuCostPreviewNote } from "@/lib/store-order";
import { skuPreviewOrders } from "@/lib/commerce-rules-sku-preview-orders";

describe("precio de la ficha", () => {
  it("skuCostPreviewNote", () => {
    const previewGuide = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };
    const previewNote = skuCostPreviewNote(skuPreviewOrders(), "SKU-1", previewGuide);
    expect(previewNote).toContain("el margen estimado pasa de $30.000 a $20.000 en P-2070 y de $30.000 a $20.000 en P-2071");
    expect(previewNote).toContain("Sumados, pasan de $60.000 a $40.000");
    expect(previewNote).toContain("P-2071 ya está cobrado");
    expect(previewNote).toContain("su utilidad realizada pasa de $27.000 a $17.000");
    expect(previewNote).toContain("No es un cobro nuevo");
    expect(previewNote).toContain("P-2073 no cierra el margen estimado");
    expect(previewNote).not.toContain("P-2072");
    expect(previewNote).not.toContain("3001234567");
    expect(previewNote).not.toContain("Calle 10");
    expect(previewNote).not.toContain("este período");
  });
});
