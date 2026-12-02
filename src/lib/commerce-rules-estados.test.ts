import { describe, expect, it } from "vitest";
import { applyOrderAction } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("estados y permisos", () => {
  it("confirmar y cobrar no cambian el total guardado", () => {
    const pending = order({ status: "pendiente_confirmacion" });
    const confirmed = applyOrderAction(pending, "confirmar");
    expect([confirmed.order?.status, confirmed.order?.total, confirmed.order?.collected]).toEqual(["confirmado", pending.total, false]);
    const delivered = order({ status: "entregado", providerRef: "DP-10" });
    const paid = applyOrderAction(delivered, "cobrar");
    expect([paid.order?.collected, paid.order?.total]).toEqual([true, delivered.total]);
    expect(applyOrderAction(pending, "cobrar").order).toBeNull();
  });
});
