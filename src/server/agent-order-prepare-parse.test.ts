import { describe, expect, it } from "vitest";
import { parseOpenAIOrderPrepare } from "@/server/agent-order-prepare";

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
