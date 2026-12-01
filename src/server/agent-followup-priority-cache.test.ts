import { describe, expect, it } from "vitest";
import {
  clearFollowupPriorityCache,
  getFollowupPriorityPreview,
  rememberFollowupPriority,
  type FollowupPriority,
} from "@/server/agent-followup-priority";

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
