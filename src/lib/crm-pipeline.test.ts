import { describe, expect, it } from "vitest";
import { normalizeFollowupStage, nextFollowupStages } from "@/lib/crm-pipeline";

describe("normalizeFollowupStage", () => {
  it("acepta etapas válidas y cae a nuevo", () => {
    expect(normalizeFollowupStage("contactar")).toBe("contactar");
    expect(normalizeFollowupStage("")).toBe("nuevo");
    expect(normalizeFollowupStage("otra")).toBe("nuevo");
  });
});

describe("nextFollowupStages", () => {
  it("ofrece avances desde nuevo", () => { expect(nextFollowupStages("nuevo")).toEqual(["contactar", "espera", "negociacion"]); });
});
