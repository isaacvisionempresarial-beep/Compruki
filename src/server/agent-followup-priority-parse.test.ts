import { describe, expect, it } from "vitest";
import { parseOpenAIFollowupPriority } from "@/server/agent-followup-priority";
import { followupPriorityTestOrders as orders } from "@/server/agent-followup-priority-test-orders";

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
