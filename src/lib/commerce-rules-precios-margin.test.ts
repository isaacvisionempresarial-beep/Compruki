import { describe, expect, it } from "vitest";
import { orderMargin, summarizeStoreOrders } from "@/lib/store-order";

import { order } from "@/lib/commerce-rules-fixtures";
import { FAJA_LINE } from "@/lib/commerce-rules-precios-fixtures";

describe("precios y utilidad", () => {
  it("sin costo no inventa margen", () => {
    const open = order({ status: "confirmado", lines: [FAJA_LINE] });
    expect(orderMargin(open)).toBeNull();
    expect(summarizeStoreOrders([open]).estimatedMargin.missing).toBe(1);
  });
});
