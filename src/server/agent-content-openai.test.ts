import { describe, expect, it } from "vitest";
import { getContentDraftPreview, rememberContentPreview } from "@/server/agent-content";
import {
  openaiPreviewTestFacts as facts,
  openaiPreviewTestPack,
} from "@/server/agent-content-openai-test-facts";

describe("preview de borradores OpenAI", () => {
  it("recuerda la generación openai sin volver a llamar al modelo", async () => {
    rememberContentPreview(facts.sku, openaiPreviewTestPack(facts));

    const preview = await getContentDraftPreview(facts.sku);
    expect(preview?.via).toBe("openai");
    expect(preview?.drafts).toHaveLength(3);
    expect(preview?.costEstimateCop).toBe(12);
    expect(preview?.drafts.every((draft) => draft.source === "openai")).toBe(true);
  });
});
