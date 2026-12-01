import { describe, expect, it } from "vitest";
import {
  fichaDrift,
  fichaDriftNote,
  storedSkuLines
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("storedSkuLines y fichaDrift final", () => {
    expect(fichaDrift([{ number: "P-2041", unitPrice: 80_000 }], { price: 80_000, cost: 50_000, shipping: 8_000, commissions: 2_000 }).costNumbers).toEqual([]);
    const listed = storedSkuLines(
      [
        { number: "P-2042", lines: [{ sku: "SKU-1", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }] },
        { number: "P-2043", lines: [{ sku: "OTRO", unitPrice: 10_000 }] },
      ],
      "sku-1",
    );
    expect(listed).toEqual([{ number: "P-2042", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }]);
    expect(JSON.stringify(listed)).not.toContain("300");
    expect(fichaDriftNote(fichaDrift(listed, { price: 90_000, cost: 40_000, shipping: 8_000, commissions: 2_000 }), 90_000)).toContain("1 pedido guardó $80.000");
    expect(storedSkuLines([], "")).toEqual([]);
  });
});
