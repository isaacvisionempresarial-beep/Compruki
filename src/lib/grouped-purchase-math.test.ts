import { describe, expect, it } from "vitest";
import { sameShipDiscountCop, sameShipExtraUnits } from "@/lib/grouped-purchase-math";
import { DEFAULT_GROUPED_PURCHASE_SETTINGS } from "@/lib/grouped-purchase-types";

describe("grouped purchase math", () => {
  it("cuenta extras solo en grupos con código", () => {
    expect(
      sameShipExtraUnits([
        { quantity: 1, product: { sku: "A", dropiShipGroupId: "G1" } },
        { quantity: 2, product: { sku: "B", dropiShipGroupId: "G1" } },
        { quantity: 3, product: { sku: "C", dropiShipGroupId: "" } },
      ]),
    ).toBe(2);
  });

  it("aplica descuento por unidad adicional", () => {
    expect(
      sameShipDiscountCop(
        [
          { quantity: 1, product: { sku: "A", dropiShipGroupId: "G1" } },
          { quantity: 1, product: { sku: "B", dropiShipGroupId: "G1" } },
        ],
        DEFAULT_GROUPED_PURCHASE_SETTINGS,
      ),
    ).toBe(5000);
  });

  it("sin descuento si está apagado", () => {
    expect(
      sameShipDiscountCop(
        [
          { quantity: 2, product: { sku: "A", dropiShipGroupId: "G1" } },
        ],
        { enabled: false, sameShipDiscountCop: 5000 },
      ),
    ).toBe(0);
  });
});
