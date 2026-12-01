import { describe, expect, it } from "vitest";
import {
  attentionCostAside,
  attentionQueues,
  attentionSheetText,
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("costo en También cuando hay otro paso", () => {
    const todayCost = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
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
    expect(attentionCostAside("Si las usas, el margen estimado de este pedido pasa de $30.000 a $20.000. Este pedido ya cuenta. No es dinero cobrado. El total guardado no cambia.", ready, todayCost)).toBe("");
    expect(attentionQueues([quiet], [], true, sameCosts).some((queue) => queue.id === "cola-costo-hoy")).toBe(false);
  });
});
