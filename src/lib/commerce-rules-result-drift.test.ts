import { describe, expect, it } from "vitest";
import { resultDriftNote } from "@/lib/store-order";
import { expectText } from "@/lib/commerce-rules-expect-text";
import { BARE, CONFIRMED, COST, COST_HAS, PENDING, PRICE_HAS } from "@/lib/commerce-rules-result-drift-fixtures";
describe("precio de la ficha", () => {
  it("resultDriftNote de precio y costo", () => {
    expectText(resultDriftNote([CONFIRMED], "SKU-1", [{ sku: "SKU-1", price: 90_000 }]), PRICE_HAS, ["3001234567"]);
    expectText(resultDriftNote([CONFIRMED], "SKU-1", [], COST), COST_HAS);
    expect([resultDriftNote([CONFIRMED], "SKU-1", [{ sku: "SKU-1", price: 80_000 }]), resultDriftNote([PENDING], "SKU-1", [{ sku: "SKU-1", price: 90_000 }]), resultDriftNote([CONFIRMED], "SKU-1", []), resultDriftNote([BARE], "SKU-1", [], COST)]).toEqual(["", "", "", ""]);
  });
});
