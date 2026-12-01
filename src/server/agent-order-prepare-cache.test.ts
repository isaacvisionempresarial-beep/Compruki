import { describe, expect, it } from "vitest";
import {
  clearOrderPrepareCache,
  getOrderPreparePreview,
  rememberOrderPrepare,
  type OrderPreparePack,
} from "@/server/agent-order-prepare";

describe("cache prepare", () => {
  it("recuerda el paquete", () => {
    clearOrderPrepareCache();
    const pack: OrderPreparePack = {
      orderNumber: "PED-2001",
      ready: true,
      blockers: [],
      checklist: ["a", "b"],
      handoffText: "Pedido PED-2001",
      via: "openai",
      costEstimateCop: 5,
    };
    rememberOrderPrepare(pack);
    expect(getOrderPreparePreview("ped-2001")?.via).toBe("openai");
    clearOrderPrepareCache();
    expect(getOrderPreparePreview("PED-2001")).toBeNull();
  });
});
