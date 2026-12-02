import { describe, expect, it } from "vitest";
import { attentionQueues, attentionSheetText } from "@/lib/store-order";
import { costoCopyOrders } from "@/lib/commerce-rules-costo-copy-orders";

describe("precio de la ficha", () => {
  it("cola costo hoy", () => {
    const { quiet } = costoCopyOrders();
    const todayCost = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
    expect(attentionQueues([quiet], [], true, todayCost).map((queue) => queue.id)).toEqual(["cola-costo-hoy"]);
    const quietSheet = attentionSheetText([quiet], [], true, [], todayCost);
    expect(quietSheet).toContain("Siguiente paso: Usar las cifras de hoy.");
    for (const text of ["hoy tiene el costo en $50.000", "esta lista no las guarda", "Este pedido ya cuenta", "el margen estimado de este pedido pasa de $30.000 a $20.000", "La utilidad realizada pasa de $30.000 a $20.000"]) expect(quietSheet).toContain(text);
  });
});
