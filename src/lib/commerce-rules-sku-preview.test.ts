import { describe, expect, it } from "vitest";
import { skuCostPreviewNote } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("skuCostPreviewNote", () => {
    const previewGuide = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };
    const previewNote = skuCostPreviewNote(
      [
        order({ number: "P-2070", status: "confirmado" }),
        order({ number: "P-2071", status: "entregado", collected: true, actualShipping: 10_000, collectionCost: 3_000 }),
        order({ number: "P-2072", status: "pendiente_confirmacion" }),
        order({
          number: "P-2073",
          status: "confirmado",
          total: 90_000,
          lines: [
            { sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 },
            { sku: "OTRO", title: "Otro", unitPrice: 10_000, quantity: 1 },
          ],
        }),
      ],
      "SKU-1",
      previewGuide,
    );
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
