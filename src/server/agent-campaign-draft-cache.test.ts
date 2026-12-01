import { describe, expect, it } from "vitest";
import {
  clearCampaignDraftCache,
  getCampaignDraftPreview,
  rememberCampaignDraft,
  type CampaignDraft,
} from "@/server/agent-campaign-draft";

describe("cache campaña", () => {
  it("recuerda el borrador", () => {
    clearCampaignDraftCache();
    const draft: CampaignDraft = {
      sku: "SKU-01",
      productTitle: "Chaqueta Urban",
      hypothesis: "Probar un anuncio corto sin gastar hasta confirmar tope.",
      headline: "Titular",
      primaryText: "Texto de anuncio de prueba con precio de ficha.",
      audienceHint: "Abrigos Colombia",
      budgetNote: "Tope sugerido: confirma tú.",
      cta: "Ver",
      via: "openai",
      costEstimateCop: 8,
    };
    rememberCampaignDraft(draft);
    expect(getCampaignDraftPreview("sku-01")?.via).toBe("openai");
    clearCampaignDraftCache();
    expect(getCampaignDraftPreview("SKU-01")).toBeNull();
  });
});
