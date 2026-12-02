import { describe, expect, it } from "vitest"; import { attentionSheetText } from "@/lib/store-order"; import { order } from "@/lib/commerce-rules-fixtures"; import { expectText } from "@/lib/commerce-rules-expect-text";
describe("cierre de pedidos", () => {
  it("el aviso para copiar trae el mensaje y no el celular", () => {
    const delivered = order({ status: "entregado", number: "P-2020", id: "dddddddd-dddd-4ddd-8ddd-dddddddddddd", collected: true, providerRef: "DP-20" });
    expectText(attentionSheetText([delivered], [], true), ["Falta avisarle al cliente (1)", "Siguiente paso: Marcar aviso.", "Mensaje para copiar. Copiarlo no lo envía:", "Hola Ana. Tu pedido P-2020:", "Nadie lo cobró en esta tienda."], ["3001234567", "Calle 10"]);
    const blocked = order({ status: "confirmado", number: "P-2021", id: "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee", providerRef: "" });
    expect(attentionSheetText([blocked], [], true)).not.toContain("Hola Ana.");
  });
});
