import { describe, expect, it } from "vitest";
import {
  clearCustomerDraftCache,
  getCustomerDraftPreview,
  rememberCustomerDraft,
  type CustomerMessageDraft,
} from "@/server/agent-customer-draft";

describe("cache borrador cliente", () => {
  it("recuerda el borrador tras Generar", () => {
    clearCustomerDraftCache();
    const draft: CustomerMessageDraft = {
      orderNumber: "PED-1001",
      text: "Hola Ana. Tu pedido PED-1001 está confirmado.",
      via: "openai",
      costEstimateCop: 4,
    };
    rememberCustomerDraft(draft);
    expect(getCustomerDraftPreview("PED-1001")?.via).toBe("openai");
    clearCustomerDraftCache();
    expect(getCustomerDraftPreview("PED-1001")).toBeNull();
  });
});
