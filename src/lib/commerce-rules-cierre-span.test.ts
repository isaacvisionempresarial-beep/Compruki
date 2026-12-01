import { describe, expect, it } from "vitest";
import {
  closePhrase,
  dispatchSheetOrders,
  dispatchSheetText,
  ordersInSpan,
  resultsByProduct,
  summarizeStoreOrders,
  widerPeriodWithResults,
} from "@/lib/store-order";
import { buildCierreSpanOrders } from "@/lib/commerce-rules-cierre-span-fixtures";

describe("cierre de pedidos", () => {
  it("recorta las cifras por fecha y deja fuera de la hoja lo que no está en curso", () => {
    const { pending, moving } = buildCierreSpanOrders();
    expect(ordersInSpan([pending, moving], "hoy", "2026-11-20").map((item) => item.number)).toEqual(["P-2002"]);
    expect(ordersInSpan([pending, moving], "todo", "2026-11-20")).toHaveLength(2);
    expect(dispatchSheetOrders([pending, moving]).map((item) => item.number)).toEqual(["P-2002"]);
    const sheet = dispatchSheetText([pending, moving]);
    expect(sheet).toContain("Pedido P-2002");
    expect(sheet).toContain("Total guardado");
    expect(sheet).not.toContain("P-2001");
    expect(sheet).not.toContain("secreto-del-cliente");
    expect(sheet).toContain("no crea el pedido en Dropi");
  });

  it("incluye en Hoy un pedido viejo que se movió hoy y conserva su total guardado", () => {
    const { moved, quiet } = buildCierreSpanOrders();
    expect(ordersInSpan([moved, quiet], "hoy", "2026-11-20", "creados")).toHaveLength(0);
    expect(ordersInSpan([moved, quiet], "hoy", "2026-11-20", "movidos").map((item) => item.number)).toEqual(["P-2002"]);
    const summary = summarizeStoreOrders(ordersInSpan([moved], "hoy", "2026-11-20", "movidos"));
    expect(summary.confirmed.amount).toBe(moved.total);
    expect(dispatchSheetText(ordersInSpan([moved], "hoy", "2026-11-20", "movidos"))).toContain("Pedido P-2002");
    expect(closePhrase("hoy", "movidos")).toBe("movimientos de hoy");
    expect(closePhrase("7d")).toBe("pedidos creados en los últimos 7 días");
    expect(resultsByProduct(ordersInSpan([moved], "hoy", "2026-11-20", "movidos"))).toHaveLength(1);
    expect(widerPeriodWithResults([moved], "hoy", [], "2026-11-20", "creados")).toBe("30d");
  });
});
