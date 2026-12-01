import { describe, expect, it } from "vitest";
import { outsideCostCopyNote, periodCostShiftNote } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";
import { OUTSIDE_COPY_ROWS, PREVIEW_GUIDE as previewGuide } from "@/lib/commerce-rules-period-shift-outside-cases";


describe("precio de la ficha", () => {
  it("periodCostShiftNote fuera del período y outsideCostCopyNote", () => {
    const outsideSum = periodCostShiftNote(
      [order({ number: "P-2090", status: "confirmado" })],
      [previewGuide],
      "este período",
      [
        order({ number: "P-2093", status: "confirmado" }),
        order({ number: "P-2094", status: "entregado", collected: true, actualShipping: 10_000, collectionCost: 3_000 }),
        order({ number: "P-2095", status: "cancelado" }),
      ],
    );
    expect(outsideSum).toContain("Fuera de este período, el margen estimado pasa de $60.000 a $40.000");
    expect(outsideSum).toContain("Fuera de este período, la utilidad realizada pasa de $27.000 a $17.000");
    expect(outsideSum).toContain("La ficha también copia esos pedidos. Esta vista no guarda el costo.");
    expect(outsideSum).not.toContain("3001234567");
    expect(outsideSum).not.toContain("Calle 10");
    const onlyAway = periodCostShiftNote(
      [order({ number: "P-2096", status: "confirmado", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 50_000, unitShipping: 8_000, unitCommissions: 2_000 }] })],
      [previewGuide],
      "este período",
      [order({ number: "P-2093", status: "confirmado" })],
    );
    expect(onlyAway).toContain("Fuera de este período, el margen estimado pasa de $30.000 a $20.000");
    expect(onlyAway).not.toContain("P-2096");
    expect(onlyAway).not.toContain("3001234567");
    const outsideCopy = outsideCostCopyNote(OUTSIDE_COPY_ROWS, previewGuide);

    expect(outsideCopy).toContain("P-2100 y P-2101 guardan el costo en cifras distintas y pasarían a $50.000");
    expect(outsideCopy).toContain("Sigue pendiente: no entra al margen ni a la utilidad.");
    expect(outsideCopy).toContain("Está cancelado: no entra al margen ni a la utilidad.");
    expect(outsideCopy).toContain("Siguen fuera: el margen estimado y la utilidad no se mueven.");
    expect(outsideCopy).not.toContain("P-2102");
    expect(outsideCopy).not.toContain("P-2103");
    expect(outsideCopy).not.toContain("3001234567");
    expect(outsideCostCopyNote([OUTSIDE_COPY_ROWS[2]], previewGuide)).toBe("");
  });
});
