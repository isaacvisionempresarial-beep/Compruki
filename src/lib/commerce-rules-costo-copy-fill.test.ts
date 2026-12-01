import { describe, expect, it } from "vitest";
import { orderCostCopyNote } from "@/lib/store-order";
import { costoCopyOrders } from "@/lib/commerce-rules-costo-copy-orders";

describe("precio de la ficha", () => {
  it("orderCostCopyNote cuando faltan cifras", () => {
    const { bare, bareOutside, bareCollected } = costoCopyOrders();
    const todayCost = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
    const fillNote = orderCostCopyNote(bare, todayCost);
    expect(fillNote).toContain("Si las anotas, el margen estimado de este pedido hoy no cierra y quedaría en $20.000");
    expect(fillNote).toContain("Este pedido ya cuenta");
    const fillOutside = orderCostCopyNote(bareOutside, todayCost);
    for (const text of ["Si las anotas, este pedido sigue fuera", "El margen estimado y la utilidad no se mueven"]) expect(fillOutside).toContain(text);
    expect(fillOutside).not.toContain("ya cuenta");
    const fillCollected = orderCostCopyNote(bareCollected, todayCost);
    expect(fillCollected).toContain("La utilidad realizada hoy no cierra y quedaría en $20.000");
    expect(fillCollected).toContain("No es un cobro nuevo");
  });
});
