import { describe, expect, it } from "vitest";
import {
  clearFollowupPriorityCache,
  getFollowupPriorityPreview,
  parseOpenAIFollowupPriority,
  rememberFollowupPriority,
  type FollowupPriority,
} from "@/server/agent-followup-priority";
import { orders } from "@/server/agent-followup-priority-fixtures";

describe("parseOpenAIFollowupPriority", () => {
  it("solo acepta pedidos reales y limpia", () => {
    const parsed = parseOpenAIFollowupPriority(
      JSON.stringify({
        suggestions: [
          { orderNumber: "PED-1001", reason: "Revisar incidencia con Dropi y OpenAI" },
          { orderNumber: "PED-9999", reason: "No existe" },
        ],
      }),
      orders,
    );
    expect(parsed).toHaveLength(1);
    expect(parsed?.[0]?.reason).not.toMatch(/Dropi|OpenAI/i);
  });
});

describe("cache prioridad", () => {
  it("recuerda", () => {
    clearFollowupPriorityCache();
    const pack: FollowupPriority = {
      suggestions: [
        {
          orderNumber: "PED-1001",
          customerName: "Ana",
          phone: "3001234567",
          reason: "Incidencia abierta",
        },
      ],
      via: "openai",
      costEstimateCop: 4,
    };
    rememberFollowupPriority(pack);
    expect(getFollowupPriorityPreview()?.via).toBe("openai");
    clearFollowupPriorityCache();
    expect(getFollowupPriorityPreview()).toBeNull();
  });
});
