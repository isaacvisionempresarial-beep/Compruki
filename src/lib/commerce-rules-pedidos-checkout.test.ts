import { describe, expect, it } from "vitest";
import { pendingCheckoutMatch, validateCheckout } from "@/lib/store-order";
import { checkout, order } from "@/lib/commerce-rules-fixtures";
describe("pedidos y antiabuso: checkout", () => {
  it("reconoce el mismo checkout solo dentro de media hora", () => {
    const pending = order({ status: "pendiente_confirmacion", department: "Valle", createdAt: "2026-11-20T15:00:00.000Z", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, variant: "Negro L" }] });
    const match = (input: ReturnType<typeof checkout>, now: string) => pendingCheckoutMatch(pending, input, now);
    expect([match(checkout(), "2026-11-20T15:20:00.000Z"), match(checkout(), "2026-11-20T15:31:00.000Z"), match(checkout({ address: "Otra dirección 123" }), "2026-11-20T15:10:00.000Z")]).toEqual([true, false, false]);
  });
  it("rechaza un checkout sin aceptación o con cantidad fuera de rango", () => {
    expect(validateCheckout(checkout({ accepted: false }))).toMatch(/condiciones/);
    expect(validateCheckout(checkout({ lines: [{ sku: "SKU-1", quantity: 6 }] }))).toMatch(/1 a 5/);
  });
});
