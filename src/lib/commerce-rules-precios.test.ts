import { describe, expect, it } from "vitest";
import {
  orderMargin,
  orderRealizedMargin,
  orderTotal,
  summarizeStoreOrders,
  validateLineEdits,
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precios y utilidad", () => {
  it("el total es precio por cantidad y la talla no entra en la cuenta", () => {
    expect(orderTotal([{ unitPrice: 80_000, quantity: 2 }])).toBe(160_000);
    const edited = validateLineEdits(
      order({
        status: "pendiente_confirmacion",
        lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, variant: "Negro L", sizeKind: "talla" }],
      }),
      [{ sku: "SKU-1", variant: "Negro L", nextVariant: "Beige Xl", quantity: 2 }],
      () => ({ variants: ["Negro L", "Beige Xl"], sizeKind: "talla" }),
    );
    expect(edited.error).toBeNull();
    expect(edited.lines?.[0]?.unitPrice).toBe(80_000);
    expect(orderTotal(edited.lines ?? [])).toBe(160_000);
  });

  it("separa el total cobrado de la utilidad y resta el flete de devolución", () => {
    const collected = order({ status: "entregado", collected: true, number: "P-2002" });
    const returned = order({
      status: "devuelto",
      number: "P-2003",
      returnFreight: 5_000,
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }],
    });
    const summary = summarizeStoreOrders([collected, returned]);

    expect(orderRealizedMargin(collected)).toBe(30_000);
    expect(summary.collected.amount).toBe(80_000);
    expect(summary.realized.amount).toBe(25_000);
    expect(summary.estimatedMargin.amount).not.toBe(summary.collected.amount);
  });

  it("sin costo no inventa margen", () => {
    const open = order({
      status: "confirmado",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }],
    });
    expect(orderMargin(open)).toBeNull();
    expect(summarizeStoreOrders([open]).estimatedMargin.missing).toBe(1);
  });
});
