import type { OnboardingProgress, SaasGuide } from "@/server/agent-saas-guide-types";
import { scoreLabel } from "@/server/agent-saas-guide-progress";
import { parseOpenAISaasGuide } from "@/server/agent-saas-guide-template";
import { SAAS_GUIDE_SYSTEM } from "@/server/agent-saas-guide-generate-openai-system";

/** Pide la guía a OpenAI; null si no hay respuesta usable. */
export async function requestSaasGuide(progress: OnboardingProgress): Promise<SaasGuide | null> {
  const { chatJsonCompletion } = await import("@/server/openai-client");
  const completion = await chatJsonCompletion({ system: SAAS_GUIDE_SYSTEM, user: JSON.stringify(progress), maxTokens: 700 });
  const parsed = completion.ok ? parseOpenAISaasGuide(completion.text, progress) : null;
  if (!completion.ok || !parsed) return null;
  return { progress, scoreLabel: scoreLabel(progress), steps: parsed.steps, nextFocus: parsed.nextFocus, supportNote: parsed.supportNote, via: "openai", costEstimateCop: completion.costEstimateCop };
}
