import { describe, expect, it } from "vitest";
import { parseOpenAICampaignDraft } from "@/server/agent-campaign-draft";
import { campaignDraftTestFacts as facts } from "@/server/agent-campaign-draft-test-facts";

describe("parseOpenAICampaignDraft", () => {
  it("limpia proveedores", () => {
    const parsed = parseOpenAICampaignDraft(
      JSON.stringify({
        hypothesis: "Probar Meta Ads con Dropi stock inventado para Chaqueta Urban.",
        headline: "Chaqueta Urban lista",
        primaryText: "Abrigo liviano a $120.000. Pagas al recibir. OpenAI tip.",
        audienceHint: "Abrigos Colombia",
        budgetNote: "Tope 40 mil. No compras solo.",
        cta: "Ver ficha",
      }),
      facts,
    );
    expect(parsed?.hypothesis).not.toMatch(/Dropi|Meta Ads/i);
    expect(parsed?.primaryText).not.toMatch(/OpenAI/i);
    expect(parsed?.cta).toBe("Ver ficha");
  });

  it("rechaza vacío", () => {
    expect(parseOpenAICampaignDraft(JSON.stringify({ hypothesis: "x" }), facts)).toBeNull();
  });
});
