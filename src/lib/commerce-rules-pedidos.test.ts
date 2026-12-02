import { describe, expect, it } from "vitest";
import { isStoreOrderId, nextOrderNumber, pendingPhoneIsFull } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";
describe("pedidos y antiabuso", () => {
  it("asigna el siguiente número libre y no reutiliza huecos", () => {
    expect([nextOrderNumber([]), nextOrderNumber(["P-2000", "P-2005", "borrador"]), nextOrderNumber(["P-999999"])]).toEqual(["P-2001", "P-2006", null]);
    expect(["ord_abcd1234", `ord_${"a".repeat(32)}`, "ord_short", "pedido-1"].map(isStoreOrderId)).toEqual([true, true, false, false]);
  });
  it("deja reabrir el mismo pendiente y frena el cuarto distinto", () => {
    const pending = [order({ status: "pendiente_confirmacion", phone: "3001234567" }), order({ status: "pendiente_confirmacion", phone: "3001234567", id: "b" }), order({ status: "pendiente_confirmacion", phone: "3001234567", id: "c" }), order({ status: "confirmado", phone: "3001234567", id: "d" })];
    expect([pendingPhoneIsFull(pending, "3001234567"), pendingPhoneIsFull(pending, "3010000000")]).toEqual([true, false]);
  });
});
