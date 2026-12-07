import { describe, expect, it } from "vitest";
import {
  CART_QTY_HARD_MAX,
  maxOrderQtyForStock,
  quantityBySku,
  trackedManualStock,
} from "@/lib/catalog-stock";

describe("catalog stock rules", () => {
  it("solo controla stock manual positivo", () => {
    expect(trackedManualStock(0)).toBeNull();
    expect(trackedManualStock(-1)).toBeNull();
    expect(trackedManualStock(3)).toBe(3);
    expect(maxOrderQtyForStock(0)).toBe(CART_QTY_HARD_MAX);
    expect(maxOrderQtyForStock(2)).toBe(2);
    expect(maxOrderQtyForStock(20)).toBe(CART_QTY_HARD_MAX);
  });

  it("suma cantidades del mismo SKU", () => {
    expect(
      quantityBySku(
        [
          { sku: "A", quantity: 2 },
          { sku: "a", quantity: 1 },
          { sku: "B", quantity: 4 },
        ],
        "A",
      ),
    ).toBe(3);
  });
});
