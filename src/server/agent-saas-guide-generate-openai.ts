import { rememberSaasGuide, type SaasGuide } from "@/server/agent-saas-guide-types";
import { scoreLabel } from "@/server/agent-saas-guide-progress";
import { parseOpenAISaasGuide } from "@/server/agent-saas-guide-template";
import type { OnboardingProgress } from "@/server/agent-saas-guide-types";
import { SAAS_GUIDE_SYSTEM } from "@/server/agent-saas-guide-generate-openai-system";

export async function tryOpenAISaasGuide(
  progress: OnboardingProgress,
  template: SaasGuide,
): Promise<SaasGuide> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const completion = await chatJsonCompletion({
      system: SAAS_GUIDE_SYSTEM,
      user: JSON.stringify(progress),
      maxTokens: 700,
    });

    if (!completion.ok) {
      rememberSaasGuide(template);
      return template;
    }

    const parsed = parseOpenAISaasGuide(completion.text, progress);
    if (!parsed) {
      rememberSaasGuide(template);
      return template;
    }

    const guide: SaasGuide = {
      progress,
      scoreLabel: scoreLabel(progress),
      steps: parsed.steps,
      nextFocus: parsed.nextFocus,
      supportNote: parsed.supportNote,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
    };
    rememberSaasGuide(guide);
    return guide;
  } catch {
    rememberSaasGuide(template);
    return template;
  }
}
