import { describe, expect, it } from "vitest";
import {
  groupedPurchaseDiscountLabel,
  groupedPurchaseValueBase,
  sameShipDiscountCop,
  sameShipExtraUnits,
  unitSameShipDiscountCop,
} from "@/lib/grouped-purchase-math";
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

  it("aplica descuento fijo por unidad adicional", () => {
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

  it("porcentaje usa precio menos flete y redondea al mil en todos los del mismo envío", () => {
    expect(groupedPurchaseValueBase({ price: 80000, shipping: 10000 })).toBe(70000);
    expect(
      unitSameShipDiscountCop(
        { price: 80000, shipping: 10000, cost: 30000 },
        { enabled: true, mode: "percent", sameShipDiscountCop: 0, sameShipDiscountPercent: 10 },
      ),
    ).toBe(7000);
    expect(
      unitSameShipDiscountCop(
        { price: 49900, shipping: 14000 },
        { enabled: true, mode: "percent", sameShipDiscountCop: 0, sameShipDiscountPercent: 5 },
      ),
    ).toBe(2000);
    expect(
      sameShipDiscountCop(
        [
          {
            quantity: 1,
            product: { sku: "A", dropiShipGroupId: "G1", price: 80000, shipping: 14000 },
          },
          {
            quantity: 1,
            product: { sku: "B", dropiShipGroupId: "G1", price: 49900, shipping: 14000 },
          },
        ],
        { enabled: true, mode: "percent", sameShipDiscountCop: 0, sameShipDiscountPercent: 5 },
      ),
    ).toBe(5000);
  });

  it("sin descuento si está apagado", () => {
    expect(
      sameShipDiscountCop(
        [{ quantity: 2, product: { sku: "A", dropiShipGroupId: "G1" } }],
        { enabled: false, mode: "fixed", sameShipDiscountCop: 5000, sameShipDiscountPercent: 5 },
      ),
    ).toBe(0);
  });

  it("arma etiqueta para tienda", () => {
    expect(groupedPurchaseDiscountLabel(DEFAULT_GROUPED_PURCHASE_SETTINGS)).toContain("descuento");
    expect(
      groupedPurchaseDiscountLabel({
        enabled: true,
        mode: "percent",
        sameShipDiscountCop: 0,
        sameShipDiscountPercent: 8,
      }),
    ).toBe("8% de descuento sobre los productos del mismo envío");
  });
});
