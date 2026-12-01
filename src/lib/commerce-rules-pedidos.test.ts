import { describe, expect, it } from "vitest";
import { isStoreOrderId, nextOrderNumber, pendingPhoneIsFull } from "@/lib/store-order";

import { order } from "@/lib/commerce-rules-fixtures";

describe("pedidos y antiabuso", () => {
  it("asigna el siguiente número libre y no reutiliza huecos", () => {
    expect(nextOrderNumber([])).toBe("P-2001");
    expect(nextOrderNumber(["P-2000", "P-2005", "borrador"])).toBe("P-2006");
    expect(nextOrderNumber(["P-999999"])).toBeNull();
    for (const id of ["ord_abcd1234", `ord_${"a".repeat(32)}`]) expect(isStoreOrderId(id)).toBe(true);
    for (const id of ["ord_short", "pedido-1"]) expect(isStoreOrderId(id)).toBe(false);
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
});
