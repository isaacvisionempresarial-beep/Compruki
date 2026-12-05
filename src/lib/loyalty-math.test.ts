import { describe, expect, it } from "vitest";
import { DEFAULT_LOYALTY_SETTINGS } from "@/lib/loyalty-types";
import {
  loyaltyEarnBase,
  loyaltyEarnPoints,
  loyaltyRedeemQuote,
  orderCustomerPayable,
} from "@/lib/loyalty-math";

describe("loyalty math", () => {
  it("calcula base sin flete interno ni costo", () => {
    expect(
      loyaltyEarnBase(
        [
          { unitPrice: 89000, quantity: 1, unitShipping: 9000 },
          { unitPrice: 50000, quantity: 2, unitShipping: 5000 },
        ],
        true,
      ),
    ).toBe(80_000 + 90_000);
  });

  it("otorga puntos por cada 1000 COP de producto", () => {
    const settings = { ...DEFAULT_LOYALTY_SETTINGS, pointsPer1000Cop: 10, excludeShipping: true };
    expect(loyaltyEarnPoints([{ unitPrice: 89000, quantity: 1, unitShipping: 9000 }], settings)).toBe(800);
  });

  it("canjea puntos con tope porcentual", () => {
    const settings = { ...DEFAULT_LOYALTY_SETTINGS, copPerPoint: 10, minRedeemPoints: 50, maxRedeemPercent: 30 };
    const quote = loyaltyRedeemQuote(settings, 200, 100000, 200);
    expect(quote.error).toBeNull();
    expect(quote.points).toBe(200);
    expect(quote.discountCop).toBe(2000);
    const capped = loyaltyRedeemQuote(settings, 5000, 100000, 5000);
    expect(capped.points).toBe(3000);
    expect(capped.discountCop).toBe(30000);
  });

  it("calcula total al recibir con descuento de puntos", () => {
    expect(orderCustomerPayable(89000, 2000)).toBe(87000);
  });
});
