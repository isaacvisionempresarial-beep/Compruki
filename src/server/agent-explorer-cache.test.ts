import { describe, expect, it } from "vitest";
import { clearExplorerPreviewCache, getExplorerShortlistPreview, rememberExplorerShortlist } from "@/server/agent-explorer";
import { openaiFajaShortlist } from "@/server/agent-explorer-test-shortlist";

describe("cache de Explorador", () => {
  it("recuerda la shortlist openai tras Buscar", () => {
    clearExplorerPreviewCache(); rememberExplorerShortlist(openaiFajaShortlist());
    expect(getExplorerShortlistPreview("faja", "")).toMatchObject({ via: "openai", costEstimateCop: 7 });
    clearExplorerPreviewCache(); expect(getExplorerShortlistPreview("faja", "")).toBeNull();
  });
});
