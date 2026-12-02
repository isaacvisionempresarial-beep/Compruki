import { describe, expect, it } from "vitest";
import { closePhrase, dispatchSheetText, ordersInSpan, resultsByProduct, summarizeStoreOrders, widerPeriodWithResults } from "@/lib/store-order";
import { buildCierreSpanOrders } from "@/lib/commerce-rules-cierre-span-fixtures";
describe("cierre de pedidos", () => {
  it("incluye en Hoy un pedido viejo que se movió hoy y conserva su total guardado", () => {
    const { moved, quiet } = buildCierreSpanOrders();
    const movedToday = ordersInSpan([moved], "hoy", "2026-11-20", "movidos");
    expect([ordersInSpan([moved, quiet], "hoy", "2026-11-20", "creados").length, ordersInSpan([moved, quiet], "hoy", "2026-11-20", "movidos").map((item) => item.number)]).toEqual([0, ["P-2002"]]);
    expect([summarizeStoreOrders(movedToday).confirmed.amount, resultsByProduct(movedToday).length]).toEqual([moved.total, 1]);
    expect(dispatchSheetText(movedToday)).toContain("Pedido P-2002");
    expect([closePhrase("hoy", "movidos"), closePhrase("7d"), widerPeriodWithResults([moved], "hoy", [], "2026-11-20", "creados")]).toEqual(["movimientos de hoy", "pedidos creados en los últimos 7 días", "30d"]);
  });
});
