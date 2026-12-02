import { describe, expect, it } from "vitest";
import { attentionCostAside, attentionQueues, attentionSheetText } from "@/lib/store-order";
import { expectText } from "@/lib/commerce-rules-expect-text";
import { MIXED_HAS, QUIET, READY, SAME_COST, TODAY_COST } from "@/lib/commerce-rules-costo-aside-fixtures";
describe("precio de la ficha", () => {
  it("costo en También cuando hay otro paso", () => {
    expectText(attentionSheetText([READY], [], true, [], TODAY_COST), MIXED_HAS, ["3001234567", "Calle 10"]);
    expect(attentionCostAside("Si las usas, el margen estimado de este pedido pasa de $30.000 a $20.000. Este pedido ya cuenta. No es dinero cobrado. El total guardado no cambia.", READY, TODAY_COST)).toBe("");
    expect(attentionQueues([QUIET], [], true, SAME_COST).some((queue) => queue.id === "cola-costo-hoy")).toBe(false);
  });
});
