import { describe, expect, it } from "vitest";
import { dispatchSheetOrders, dispatchSheetText, ordersInSpan } from "@/lib/store-order";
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
});
