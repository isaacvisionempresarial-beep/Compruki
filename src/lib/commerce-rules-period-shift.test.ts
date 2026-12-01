import { describe, expect, it } from "vitest";
import { catalogDriftText, periodCostShiftNote } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("periodCostShiftNote y catalogDriftText", () => {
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
    expect(periodShift).not.toContain("Calle 10");
    expect(periodCostShiftNote([order({ number: "P-2092", status: "pendiente_confirmacion" })], [previewGuide], "este período")).toBe("");
    expect(periodCostShiftNote([order({ number: "P-2090", status: "confirmado", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 50_000, unitShipping: 8_000, unitCommissions: 2_000 }] })], [previewGuide])).toBe("");
    expect(planned).toContain("Si aparece un margen, es el que quedaría en los que ya cuentan");
    expect(planned).not.toContain("3001234567");
  });
});
