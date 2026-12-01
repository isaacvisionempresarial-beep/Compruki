import { describe, expect, it } from "vitest";
import {
  attentionCostAside,
  attentionQueues,
  attentionSheetText
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("costo en También cuando hay otro paso", () => {
    const todayCost = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
    const halfGuide = [{ sku: "SKU-1", cost: 50_000, shipping: 9_000, commissions: 2_000 }];
    const sameCosts = [{ sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }];
    const quiet = order({
      status: "entregado",
      collected: true,
      number: "P-2035",
      providerRef: "DP-35",
      customerNotifiedAt: "2026-11-20T16:00:00.000Z",
    });
    const ready = order({
      status: "confirmado",
      number: "P-2036",
      providerRef: "DP-36",
      customerNotifiedAt: "2026-11-20T16:00:00.000Z",
      id: "66666666-6666-4666-8666-666666666666",
    });
    const mixed = attentionSheetText([ready], [], true, [], todayCost);
    expect(mixed).toContain("Siguiente paso: Preparar paquete.");
    expect(mixed).toContain("También: costo de hoy.");
    expect(mixed).toContain("Si el costo va en También, no es el siguiente paso");
    expect(mixed).toContain("Ese costo no es el siguiente paso");
    expect(mixed).toContain("Si las usas, el margen estimado de este pedido pasa de $30.000 a $20.000");
    expect(mixed).toContain("Este pedido ya cuenta");
    expect(mixed).toContain("El botón del pedido lo copia. Esta lista no lo guarda.");
    expect(mixed).not.toContain("3001234567");
    expect(mixed).not.toContain("Calle 10");
    const later = order({
      status: "confirmado",
      number: "P-2110",
      providerRef: "DP-2110",
      customerNotifiedAt: "2026-11-20T16:00:00.000Z",
      id: "99999999-9999-4999-8999-999999999999",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitShipping: 8_000, unitCommissions: 2_000 }],
    });
    const laterSheet = attentionSheetText([later], [], true, [], halfGuide);
    expect(laterSheet).toContain("Siguiente paso: Preparar paquete.");
    expect(laterSheet).toContain("También: costo y cifras, costo de hoy.");
    expect(laterSheet).toContain("Ese costo no es el siguiente paso");
    expect(laterSheet).toContain("anotas lo que falta y reemplazas lo que ya no coincide");
    expect(laterSheet).toContain("hoy no cierra y quedaría en $19.000");
    expect(laterSheet).not.toContain("3001234567");
    expect(laterSheet).not.toContain("Calle 10");
    const waitFill = order({
      status: "pendiente_confirmacion",
      number: "P-2111",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }],
    });
    const waitSheet = attentionSheetText([waitFill], [], true, [], todayCost);
    expect(waitSheet).toContain("También: costo.");
    expect(waitSheet).toContain("Ese costo no es el siguiente paso");
    expect(waitSheet).toContain("Si las anotas, este pedido sigue fuera");
    expect(waitSheet).not.toContain("ya cuenta");
    expect(waitSheet).not.toContain("3001234567");
    expect(waitSheet).not.toContain("Calle 10");
    const operatorLater = attentionSheetText([ready], [], false, [], todayCost);
    expect(operatorLater).toContain("Ese costo no es el siguiente paso");
    expect(operatorLater).toContain("Lo copia el propietario. Esta lista no lo guarda.");
    expect(operatorLater).not.toContain("El botón del pedido lo copia");
    expect(attentionCostAside("Si las usas, el margen estimado de este pedido pasa de $30.000 a $20.000. Este pedido ya cuenta. No es dinero cobrado. El total guardado no cambia.", ready, todayCost)).toBe("");
    expect(attentionQueues([quiet], [], true, sameCosts).some((queue) => queue.id === "cola-costo-hoy")).toBe(false);
  });
});
