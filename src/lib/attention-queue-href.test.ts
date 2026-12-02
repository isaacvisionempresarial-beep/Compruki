import { describe, expect, it } from "vitest";
import { attentionQueueOrderHref as hrefOf } from "@/lib/order-nav";
describe("attentionQueueOrderHref", () => {
  it("manda Dropi a Sincronización", () => {
    for (const queue of ["cola-numero-dropi", "cola-numero-cerrado"]) expect(hrefOf(queue, "PED-1")).toContain("/panel/sincronizacion/");
  });
  it("ancla preparar, posventa y avisos", () => {
    for (const [queue, anchor] of [["cola-preparacion", "#pedido-preparar"], ["cola-resolver", "#pedido-posventa"], ["cola-motivo", "#pedido-avisos"], ["cola-aviso-comprador", "#pedido-entrega"]]) expect(hrefOf(queue, "PED-2")).toContain(anchor);
  });
  it("cae en herramientas para despacho y cobro", () => {
    for (const queue of ["cola-despacho", "cola-cobro"]) expect(hrefOf(queue, "PED-3")).toContain("#pedido-herramientas");
  });
});
