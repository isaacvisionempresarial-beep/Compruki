import { describe, expect, it } from "vitest";
import {
  clearSaasGuideCache,
  getSaasGuidePreview,
  rememberSaasGuide,
  type SaasGuide,
} from "@/server/agent-saas-guide";
import { saasGuideTestProgress as progress } from "@/server/agent-saas-guide-test-progress";

describe("cache saas", () => {
  it("recuerda la guía", () => {
    clearSaasGuideCache();
    const guide: SaasGuide = {
      progress,
      scoreLabel: "4 de 5 señales listas",
      steps: ["a", "b"],
      nextFocus: "Atiende pendientes humanos.",
      supportNote: "Necesito ayuda con la configuración.",
      via: "openai",
      costEstimateCop: 5,
    };
    rememberSaasGuide(guide);
    expect(getSaasGuidePreview()?.via).toBe("openai");
    clearSaasGuideCache();
    expect(getSaasGuidePreview()).toBeNull();
  });
});
