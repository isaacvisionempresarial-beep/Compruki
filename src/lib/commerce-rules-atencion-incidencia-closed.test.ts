import { describe, expect, it } from "vitest";
import { attentionSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("cierre de pedidos", () => {
  it("avisa del número tardío en un pedido ya cerrado", () => {
    const closed = order({ status: "entregado", number: "P-2014", id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc", collected: true, providerRef: "", customerNotifiedAt: "2026-11-20T18:00:00.000Z" });
    const closedSheet = attentionSheetText([closed], [], true);
    expect(closedSheet).toContain("Falta el número en un pedido ya cerrado (1)");
    expect(closedSheet).toContain("no crea otro pedido");
    expect(closedSheet).toContain("Celular: 3001234567");
    expect(closedSheet).not.toContain("Falta anotar el recaudo");
  });
});
