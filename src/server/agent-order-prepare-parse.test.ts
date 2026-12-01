import { describe, expect, it } from "vitest";
import {
  clearOrderPrepareCache,
  getOrderPreparePreview,
  parseOpenAIOrderPrepare,
  rememberOrderPrepare,
  type OrderPreparePack,
} from "@/server/agent-order-prepare";

describe("parseOpenAIOrderPrepare", () => {
  it("limpia proveedores", () => {
    const parsed = parseOpenAIOrderPrepare(
      JSON.stringify({
        checklist: ["Revisar sync Dropi", "Copiar paquete"],
        blockers: ["Falta OpenAI tip"],
      }),
    );
    expect(parsed?.checklist[0]).toContain("sincronización");
    expect(parsed?.blockers[0]).not.toMatch(/OpenAI/i);
  });

  it("rechaza vacío", () => {
    expect(parseOpenAIOrderPrepare(JSON.stringify({ checklist: ["solo"] }))).toBeNull();
  });
});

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
