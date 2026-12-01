import { describe, expect, it } from "vitest";
import {
  clearSupportDraftCache,
  getSupportDraftPreview,
  rememberSupportDraft,
  type SupportResolutionDraft,
} from "@/server/agent-support-draft";

describe("cache posventa", () => {
  it("recuerda el borrador", () => {
    clearSupportDraftCache();
    const draft: SupportResolutionDraft = {
      orderNumber: "PED-1001",
      bullets: ["ok"],
      customerNote: "Hola Ana. Estamos revisando tu pedido PED-1001.",
      via: "openai",
      costEstimateCop: 6,
    };
    rememberSupportDraft(draft);
    expect(getSupportDraftPreview("PED-1001")?.via).toBe("openai");
    clearSupportDraftCache();
    expect(getSupportDraftPreview("PED-1001")).toBeNull();
  });
});
