import { describe, expect, it } from "vitest";
import { forwardFollowupStage } from "@/lib/crm-pipeline";

describe("forwardFollowupStage", () => {
  it("avanza y se detiene en postventa", () => {
    expect(forwardFollowupStage("nuevo")).toBe("contactar");
    expect(forwardFollowupStage("pedido")).toBe("postventa");
    expect(forwardFollowupStage("postventa")).toBeNull();
  });
});
