import { describe, expect, it } from "vitest";
import { orderCostCopyNote } from "@/lib/store-order";
import { costoCopyOrders } from "@/lib/commerce-rules-costo-copy-orders";

describe("precio de la ficha", () => {
  it("orderCostCopyNote", () => {
    const { outside, costed } = costoCopyOrders();
    const todayCost = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
    const outsideCopyNote = orderCostCopyNote(outside, todayCost);
    for (const text of ["este pedido sigue fuera", "El margen estimado y la utilidad no se mueven"]) expect(outsideCopyNote).toContain(text);
    for (const text of ["ya cuenta", "3001234567"]) expect(outsideCopyNote).not.toContain(text);
    expect(orderCostCopyNote(costed, todayCost)).toBe("");
  });
});
