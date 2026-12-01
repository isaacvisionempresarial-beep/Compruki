import { describe, expect, it } from "vitest";
import { actionsFor, applyOrderAction, ownerOnlyOrderIntent } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("estados y permisos", () => {
  it("confirmar y cobrar no cambian el total guardado", () => {
    const pending = order({ status: "pendiente_confirmacion" });
    const confirmed = applyOrderAction(pending, "confirmar");
    expect(confirmed.order?.status).toBe("confirmado");
    expect(confirmed.order?.total).toBe(pending.total);
    expect(confirmed.order?.collected).toBe(false);

    const delivered = order({ status: "entregado", providerRef: "DP-10" });
    const paid = applyOrderAction(delivered, "cobrar");
    expect(paid.order?.collected).toBe(true);
    expect(paid.order?.total).toBe(delivered.total);
    expect(applyOrderAction(pending, "cobrar").order).toBeNull();
  });

  it("preparar exige el número anotado y el cobro es solo del propietario", () => {
    const confirmed = order({ status: "confirmado" });
    expect(applyOrderAction(confirmed, "preparar").order).toBeNull();
    expect(applyOrderAction({ ...confirmed, providerRef: "DP-10" }, "preparar").order?.status).toBe("en_preparacion");
    expect(actionsFor(order({ status: "pendiente_confirmacion" })).map((action) => action.id)).toEqual(["confirmar", "cancelar"]);
    expect(ownerOnlyOrderIntent("cobrar")).toBe(true);
    expect(ownerOnlyOrderIntent("confirmar")).toBe(false);
  });
});
