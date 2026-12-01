import { describe, expect, it } from "vitest";
import { buildSaasGuideTemplate } from "@/server/agent-saas-guide";
import { saasGuideTestProgress as progress } from "@/server/agent-saas-guide-test-progress";

describe("buildSaasGuideTemplate", () => {
  it("incluye pendientes y foco", () => {
    const guide = buildSaasGuideTemplate(progress);
    expect(guide.via).toBe("plantilla");
    expect(guide.steps.some((line) => line.includes("pendiente"))).toBe(true);
    expect(guide.nextFocus.toLowerCase()).toContain("pendiente");
    expect(guide.supportNote).toContain("Tienda piloto");
  });

  it("prioriza publicar si no hay fichas", () => {
    const guide = buildSaasGuideTemplate({
      ...progress,
      publishedProducts: 0,
      availableProducts: 0,
      pendingApprovals: 0,
    });
    expect(guide.nextFocus.toLowerCase()).toContain("publicar");
  });
});
