import { describe, expect, it } from "vitest";
import { buildCampaignDraftTemplate } from "@/server/agent-campaign-draft";
import { campaignDraftTestFacts as facts } from "@/server/agent-campaign-draft-test-facts";

describe("buildCampaignDraftTemplate", () => {
  it("arma hipótesis y copy sin gastar", () => {
    const draft = buildCampaignDraftTemplate(facts);
    expect(draft.via).toBe("plantilla");
    expect(draft.hypothesis).toContain("SKU-01");
    expect(draft.headline).toContain("Chaqueta");
    expect(draft.budgetNote.toLowerCase()).toContain("no compra");
  });
});
