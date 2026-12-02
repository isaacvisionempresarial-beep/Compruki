import { describe, it } from "vitest";
import { attentionSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";
import { expectText } from "@/lib/commerce-rules-expect-text";
import { BLOCKED_HAS, OPERATOR_HAS, OWNER_HAS, TRAVEL_HAS } from "@/lib/commerce-rules-atencion-flujo-fixtures";
describe("cierre de pedidos", () => {
  it("sigue el pedido confirmado hasta el recaudo, sin enviarlo a Dropi", () => {
    expectText(attentionSheetText([order({ status: "confirmado", number: "P-2008", id: "77777777-7777-4777-8777-777777777777", providerRef: "" })], [], true), BLOCKED_HAS, ["secreto-del-cliente"]);
    expectText(attentionSheetText([order({ status: "en_transporte", number: "P-2009", id: "88888888-8888-4888-8888-888888888888", providerRef: "DP-9" })], [], true), TRAVEL_HAS, ["Celular:"]);
    const delivered = order({ status: "entregado", number: "P-2011", id: "99999999-9999-4999-8999-999999999999", collected: false, providerRef: "DP-11", customerNotifiedAt: "2026-11-20T18:00:00.000Z" });
    expectText(attentionSheetText([delivered], [], true), OWNER_HAS, ["Celular:"]);
    expectText(attentionSheetText([delivered], [], false), OPERATOR_HAS);
  });
});
