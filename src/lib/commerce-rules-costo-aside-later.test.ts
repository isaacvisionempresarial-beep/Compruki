import { describe, it } from "vitest";
import { attentionSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";
import { expectText } from "@/lib/commerce-rules-expect-text";
import * as fx from "@/lib/commerce-rules-costo-aside-later-fixtures";
describe("precio de la ficha", () => {
  it("costo en También con guía incompleta o pendiente", () => {
    const later = order({ status: "confirmado", number: "P-2110", providerRef: "DP-2110", customerNotifiedAt: "2026-11-20T16:00:00.000Z", id: "99999999-9999-4999-8999-999999999999", lines: fx.GUIDE_LINES });
    expectText(attentionSheetText([later], [], true, [], fx.HALF_GUIDE), fx.LATER_HAS, fx.LATER_LACKS);
    expectText(attentionSheetText([order({ status: "pendiente_confirmacion", number: "P-2111", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }] })], [], true, [], fx.TODAY_COST), fx.WAIT_HAS, fx.WAIT_LACKS);
    expectText(attentionSheetText([order({ status: "confirmado", number: "P-2036", providerRef: "DP-36", customerNotifiedAt: "2026-11-20T16:00:00.000Z" })], [], false, [], fx.TODAY_COST), fx.OPERATOR_HAS, ["El botón del pedido lo copia"]);
  });
});
