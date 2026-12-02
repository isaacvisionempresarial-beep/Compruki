import { describe, expect, it } from "vitest";
import { buildFollowupPriorityTemplate } from "@/server/agent-followup-priority";
import { followupPriorityTestOrders as orders } from "@/server/agent-followup-priority-test-orders";
import type { StoreOrder } from "@/lib/store-order";
describe("buildFollowupPriorityTemplate", () => {
  it("sugiere incidencia", () => expect(buildFollowupPriorityTemplate(orders)).toMatchObject({ via: "plantilla", suggestions: expect.arrayContaining([expect.objectContaining({ orderNumber: "PED-1001" })]) }));
  it("prioriza aviso del comprador sin leer", () => {
    const withNote = [{ ...orders[0], status: "pendiente_confirmacion" as const, buyerNote: "Preferencia de horario" }, ...orders.slice(1)] as StoreOrder[];
    const first = buildFollowupPriorityTemplate(withNote).suggestions.find((item) => item.orderNumber === "PED-1001");
    expect(first?.reason).toMatch(/aviso/i);
  });
});
