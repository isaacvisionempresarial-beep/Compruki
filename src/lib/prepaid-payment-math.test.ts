import { describe, expect, it } from "vitest";
import {
  clampPrepaidPercent,
  prepaidDiscountCop,
  unitPrepaidDiscountCop,
} from "@/lib/prepaid-payment-math";

describe("prepaid payment math", () => {
  it("clampa el % entre 5 y 10", () => {
    expect(clampPrepaidPercent(3)).toBe(5);
    expect(clampPrepaidPercent(8)).toBe(8);
    expect(clampPrepaidPercent(20)).toBe(10);
  });

  it("calcula descuento por unidad sobre precio menos flete y redondea al mil", () => {
    expect(
      unitPrepaidDiscountCop(
        { price: 80000, shipping: 14000 },
        { enabled: true, discountPercent: 5 },
      ),
    ).toBe(3000);
    expect(
      unitPrepaidDiscountCop(
        { price: 49900, shipping: 14000 },
        { enabled: true, discountPercent: 5 },
      ),
    ).toBe(2000);
  });

  it("suma descuento de todas las líneas cuando prepago está activo", () => {
    expect(
      prepaidDiscountCop(
        [
          { sku: "A", quantity: 1 },
          { sku: "B", quantity: 1 },
        ],
        { A: 3000, B: 2000 },
      ),
    ).toBe(5000);
  });

  it("sin prepago el descuento unitario es 0", () => {
    expect(
      unitPrepaidDiscountCop({ price: 80000, shipping: 14000 }, { enabled: false, discountPercent: 5 }),
    ).toBe(0);
  });
});
