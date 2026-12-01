import { describe, expect, it } from "vitest";
import { resultDriftNote } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("resultDriftNote con costos distintos en el mismo producto", () => {
    const confirmed = order({ status: "confirmado", number: "P-2034" });
    const otherCost = order({ status: "confirmado", number: "P-2038", id: "77777777-7777-4777-8777-777777777777", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 30_000, unitShipping: 8_000, unitCommissions: 2_000 }] });
    const resultMixed = resultDriftNote([confirmed, otherCost], "SKU-1", [], [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }]);
    expect(resultMixed).toContain("hoy tiene el costo en $50.000");
    expect(resultMixed).toContain("P-2034 y P-2038 guardaron el costo en cifras distintas");
    expect(resultMixed).toContain("siguen con lo guardado");
    expect(resultMixed).not.toContain("3001234567");
  });
});
