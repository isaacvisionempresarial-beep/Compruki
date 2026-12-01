import { describe, expect, it } from "vitest";
import { buildOrderPrepareTemplate } from "@/server/agent-order-prepare";
import { orderPrepareTestOrder as order } from "@/server/agent-order-prepare-test-order";

describe("buildOrderPrepareTemplate", () => {
  it("arma checklist y texto de handoff", () => {
    const pack = buildOrderPrepareTemplate(order);
    expect(pack.via).toBe("plantilla");
    expect(pack.checklist[0]).toContain("PED-2001");
    expect(pack.handoffText).toContain("Ana Ríos");
    expect(pack.blockers).toHaveLength(0);
  });

  it("bloquea sin número de sync en confirmado", () => {
    const pack = buildOrderPrepareTemplate({ ...order, providerRef: "" });
    expect(pack.blockers.length).toBeGreaterThan(0);
  });
});
