import { describe, expect, it } from "vitest";
import {
  isStoreOrderId,
  nextOrderNumber,
  pendingCheckoutMatch,
  pendingPhoneIsFull,
  validateCheckout,
} from "@/lib/store-order";
import { checkout, order } from "@/lib/commerce-rules-fixtures";

describe("pedidos y antiabuso", () => {
  it("asigna el siguiente número libre y no reutiliza huecos", () => {
    expect(nextOrderNumber([])).toBe("P-2001");
    expect(nextOrderNumber(["P-2000", "P-2005", "borrador"])).toBe("P-2006");
    expect(nextOrderNumber(["P-999999"])).toBeNull();
    expect(isStoreOrderId("ord_abcd1234")).toBe(true);
    expect(isStoreOrderId(`ord_${"a".repeat(32)}`)).toBe(true);
    expect(isStoreOrderId("ord_short")).toBe(false);
    expect(isStoreOrderId("pedido-1")).toBe(false);
  });

  it("deja reabrir el mismo pendiente y frena el cuarto distinto", () => {
    const pending = [
      order({ status: "pendiente_confirmacion", phone: "3001234567" }),
      order({ status: "pendiente_confirmacion", phone: "3001234567", id: "b" }),
      order({ status: "pendiente_confirmacion", phone: "3001234567", id: "c" }),
      order({ status: "confirmado", phone: "3001234567", id: "d" }),
    ];
    expect(pendingPhoneIsFull(pending, "3001234567")).toBe(true);
    expect(pendingPhoneIsFull(pending, "3010000000")).toBe(false);
  });

  it("reconoce el mismo checkout solo dentro de media hora", () => {
    const pending = order({
      status: "pendiente_confirmacion",
      department: "Valle",
      createdAt: "2026-11-20T15:00:00.000Z",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, variant: "Negro L" }],
    });
    const input = checkout();
    expect(pendingCheckoutMatch(pending, input, "2026-11-20T15:20:00.000Z")).toBe(true);
    expect(pendingCheckoutMatch(pending, input, "2026-11-20T15:31:00.000Z")).toBe(false);
    expect(pendingCheckoutMatch(pending, checkout({ address: "Otra dirección 123" }), "2026-11-20T15:10:00.000Z")).toBe(false);
  });

  it("rechaza un checkout sin aceptación o con cantidad fuera de rango", () => {
    expect(validateCheckout(checkout({ accepted: false }))).toMatch(/condiciones/);
    expect(validateCheckout(checkout({ lines: [{ sku: "SKU-1", quantity: 6 }] }))).toMatch(/1 a 5/);
  });
});
