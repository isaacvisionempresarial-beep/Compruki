import { describe, expect, it } from "vitest";
import {
  resultDriftNote
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("resultDriftNote de precio y costo", () => {
    const pending = order({ status: "pendiente_confirmacion", number: "P-2033" });
    const bare = order({
      status: "confirmado",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }],
    });
    const confirmed = order({ status: "confirmado", number: "P-2034" });
    const priceNote = resultDriftNote([confirmed], "SKU-1", [{ sku: "SKU-1", price: 90_000 }]);
    expect(priceNote).toContain("hoy está en $90.000");
    expect(priceNote).toContain("P-2034 guardó $80.000");
    expect(priceNote).toContain("siguen con el precio guardado");
    expect(priceNote).toContain("No es dinero cobrado.");
    expect(priceNote).not.toContain("3001234567");
    expect(resultDriftNote([confirmed], "SKU-1", [{ sku: "SKU-1", price: 80_000 }])).toBe("");
    expect(resultDriftNote([pending], "SKU-1", [{ sku: "SKU-1", price: 90_000 }])).toBe("");
    expect(resultDriftNote([confirmed], "SKU-1", [])).toBe("");
    const costNote = resultDriftNote([confirmed], "SKU-1", [], [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }]);
    expect(costNote).toContain("hoy tiene el costo en $50.000");
    expect(costNote).toContain("P-2034 guardó el costo en $40.000");
    expect(costNote).toContain("El total guardado no cambia.");
    expect(resultDriftNote([bare], "SKU-1", [], [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }])).toBe("");
    const otherCost = order({
      status: "confirmado",
      number: "P-2038",
      id: "77777777-7777-4777-8777-777777777777",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 30_000, unitShipping: 8_000, unitCommissions: 2_000 }],
    });
    const resultMixed = resultDriftNote([confirmed, otherCost], "SKU-1", [], [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }]);
    expect(resultMixed).toContain("hoy tiene el costo en $50.000");
    expect(resultMixed).toContain("P-2034 y P-2038 guardaron el costo en cifras distintas");
    expect(resultMixed).toContain("siguen con lo guardado");
    expect(resultMixed).not.toContain("3001234567");
  });
});
