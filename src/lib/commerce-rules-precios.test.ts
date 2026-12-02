import { describe, expect, it } from "vitest";
import { orderRealizedMargin, orderTotal } from "@/lib/store-order";
import { margenCase, sizedEdit } from "@/lib/commerce-rules-precios-fixtures";
describe("precios y utilidad", () => {
  it("el total es precio por cantidad y la talla no entra en la cuenta", () => {
    const edited = sizedEdit();
    expect([orderTotal([{ unitPrice: 80_000, quantity: 2 }]), edited.error, edited.lines?.[0]?.unitPrice, orderTotal(edited.lines ?? [])]).toEqual([160_000, null, 80_000, 160_000]);
  });
  it("separa el total cobrado de la utilidad y resta el flete de devolución", () => {
    const { collected, summary } = margenCase();
    expect(orderRealizedMargin(collected)).toBe(30_000);
    expect([summary.collected.amount, summary.realized.amount, summary.estimatedMargin.amount !== summary.collected.amount]).toEqual([80_000, 25_000, true]);
  });
});
