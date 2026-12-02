import { describe, expect, it } from "vitest";
import { skuCostPreviewNote } from "@/lib/store-order";
import { skuPreviewOrders } from "@/lib/commerce-rules-sku-preview-orders";

describe("precio de la ficha", () => {
  it("skuCostPreviewNote", () => {
    const previewGuide = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };
    const previewNote = skuCostPreviewNote(skuPreviewOrders(), "SKU-1", previewGuide);
    expect(previewNote).toContain("el margen estimado pasa de $30.000 a $20.000 en P-2070 y de $30.000 a $20.000 en P-2071");
    for (const text of ["Sumados, pasan de $60.000 a $40.000", "P-2071 ya está cobrado", "su utilidad realizada pasa de $27.000 a $17.000", "No es un cobro nuevo", "P-2073 no cierra el margen estimado"]) expect(previewNote).toContain(text);
    for (const text of ["P-2072", "3001234567", "Calle 10", "este período"]) expect(previewNote).not.toContain(text);
  });
});
