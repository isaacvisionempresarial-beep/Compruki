import { describe, expect, it } from "vitest";
import {
  outsideCostCopyNote,
  periodCostShiftNote,
  catalogDriftText
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("periodCostShiftNote y outsideCostCopyNote", () => {
    const previewGuide = { sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 };
    const planned = catalogDriftText(
      [{ sku: "SKU-1", title: "Faja", price: 80_000, cost: 50_000, shipping: 8_000, commissions: 2_000 }],
      [{ number: "P-2060", status: "confirmado", lines: [{ sku: "SKU-1", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }] }],
    );
    const periodShift = periodCostShiftNote(
      [
        order({ number: "P-2090", status: "confirmado" }),
        order({ number: "P-2091", status: "entregado", collected: true, actualShipping: 10_000, collectionCost: 3_000 }),
        order({ number: "P-2092", status: "pendiente_confirmacion" }),
      ],
      [previewGuide],
      "este período",
    );
    expect(periodShift).toContain("el margen estimado pasa de $60.000 a $40.000");
    expect(periodShift).toContain("La utilidad realizada pasa de $27.000 a $17.000");
    expect(periodShift).toContain("No suma pendientes, cancelados, en incidencia ni devueltos.");
    expect(periodShift).not.toContain("Fuera de este período");
    expect(periodShift).not.toContain("3001234567");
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
    expect(periodShift).not.toContain("Calle 10");
    expect(periodCostShiftNote([order({ number: "P-2092", status: "pendiente_confirmacion" })], [previewGuide], "este período")).toBe("");
    const outsideCopy = outsideCostCopyNote(
      [
        { number: "P-2100", status: "pendiente_confirmacion", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 },
        { number: "P-2101", status: "cancelado", unitPrice: 80_000, unitCost: 30_000, unitShipping: 8_000, unitCommissions: 2_000 },
        { number: "P-2102", status: "confirmado", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 },
        { number: "P-2103", status: "devuelto", unitPrice: 80_000, unitShipping: 8_000, unitCommissions: 2_000 },
      ],
      previewGuide,
    );
    expect(outsideCopy).toContain("P-2100 y P-2101 guardan el costo en cifras distintas y pasarían a $50.000");
    expect(outsideCopy).toContain("Sigue pendiente: no entra al margen ni a la utilidad.");
    expect(outsideCopy).toContain("Está cancelado: no entra al margen ni a la utilidad.");
    expect(outsideCopy).toContain("Siguen fuera: el margen estimado y la utilidad no se mueven.");
    expect(outsideCopy).not.toContain("P-2102");
    expect(outsideCopy).not.toContain("P-2103");
    expect(outsideCopy).not.toContain("3001234567");
    expect(outsideCostCopyNote([{ number: "P-2102", status: "confirmado", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }], previewGuide)).toBe("");
    expect(periodCostShiftNote([order({ number: "P-2090", status: "confirmado", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 50_000, unitShipping: 8_000, unitCommissions: 2_000 }] })], [previewGuide])).toBe("");
    expect(planned).toContain("Si aparece un margen, es el que quedaría en los que ya cuentan");
    expect(planned).not.toContain("3001234567");
  });
});
