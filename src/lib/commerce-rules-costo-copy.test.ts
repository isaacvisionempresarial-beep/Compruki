import { describe, expect, it } from "vitest";
import {
  attentionQueues,
  attentionSheetText,
  orderCostCopyNote
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("cola costo hoy y orderCostCopyNote", () => {
    const bare = order({
      status: "confirmado",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }],
    });
    const quiet = order({
      status: "entregado",
      collected: true,
      number: "P-2035",
      providerRef: "DP-35",
      customerNotifiedAt: "2026-11-20T16:00:00.000Z",
    });
    const todayCost = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
    expect(attentionQueues([quiet], [], true, todayCost).map((queue) => queue.id)).toEqual(["cola-costo-hoy"]);
    const quietSheet = attentionSheetText([quiet], [], true, [], todayCost);
    expect(quietSheet).toContain("Siguiente paso: Usar las cifras de hoy.");
    expect(quietSheet).toContain("hoy tiene el costo en $50.000");
    expect(quietSheet).toContain("esta lista no las guarda");
    expect(quietSheet).toContain("Este pedido ya cuenta");
    expect(quietSheet).toContain("el margen estimado de este pedido pasa de $30.000 a $20.000");
    expect(quietSheet).toContain("La utilidad realizada pasa de $30.000 a $20.000");
    const outsideOrder = order({ status: "pendiente_confirmacion", number: "P-2104" });
    const outsideCopyNote = orderCostCopyNote(outsideOrder, todayCost);
    expect(outsideCopyNote).toContain("este pedido sigue fuera");
    expect(outsideCopyNote).toContain("El margen estimado y la utilidad no se mueven");
    expect(outsideCopyNote).not.toContain("ya cuenta");
    expect(outsideCopyNote).not.toContain("3001234567");
    expect(orderCostCopyNote(order({ status: "confirmado", number: "P-2105", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 50_000, unitShipping: 8_000, unitCommissions: 2_000 }] }), todayCost)).toBe("");
    const fillNote = orderCostCopyNote(bare, todayCost);
    expect(fillNote).toContain("Si las anotas, el margen estimado de este pedido hoy no cierra y quedaría en $20.000");
    expect(fillNote).toContain("Este pedido ya cuenta");
    expect(fillNote).not.toContain("3001234567");
    const fillOutside = orderCostCopyNote(order({ status: "pendiente_confirmacion", number: "P-2106", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }] }), todayCost);
    expect(fillOutside).toContain("Si las anotas, este pedido sigue fuera");
    expect(fillOutside).toContain("El margen estimado y la utilidad no se mueven");
    expect(fillOutside).not.toContain("ya cuenta");
    const fillCollected = orderCostCopyNote(order({ status: "entregado", collected: true, number: "P-2107", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }] }), todayCost);
    expect(fillCollected).toContain("La utilidad realizada hoy no cierra y quedaría en $20.000");
    expect(fillCollected).toContain("No es un cobro nuevo");
  });
});
