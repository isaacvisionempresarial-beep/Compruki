import { describe, expect, it } from "vitest";
import { planRouteFromRules } from "@/server/agent-central";

describe("planRouteFromRules (inbox y pedidos)", () => {
  it("enruta Inbox y bot sin activar solo catálogo", () => {
    const plan = planRouteFromRules("revisa inbox whatsapp bot handoff");
    expect(plan.wantsInbox).toBe(true);
    expect(plan.wantsExplore).toBe(false);
  });

  it("enruta pedido por número", () => {
    const plan = planRouteFromRules("preparar pedido PED-120");
    expect(plan.wantsOrders).toBe(true);
    expect(plan.orderNumber).toMatch(/PED-?120/i);
  });
});
