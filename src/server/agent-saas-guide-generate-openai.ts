import { rememberSaasGuide, type OnboardingProgress, type SaasGuide } from "@/server/agent-saas-guide-types";
import { requestSaasGuide } from "@/server/agent-saas-guide-generate-openai-guide";

export async function tryOpenAISaasGuide(progress: OnboardingProgress, template: SaasGuide): Promise<SaasGuide> {
  const guide = (await requestSaasGuide(progress).catch(() => null)) ?? template;
  rememberSaasGuide(guide);
  return guide;
}
