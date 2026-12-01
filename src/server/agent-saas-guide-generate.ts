import { openAIKeyConfigured } from "@/server/openai-client";
import { rememberSaasGuide, type SaasGuide } from "@/server/agent-saas-guide-types";
import { getOnboardingProgress } from "@/server/agent-saas-guide-progress";
import { buildSaasGuideTemplate } from "@/server/agent-saas-guide-template";
import { tryOpenAISaasGuide } from "@/server/agent-saas-guide-generate-openai";

/**
 * AG-10 lite · guía de alta / configuración.
 * No crea tickets reales ni cambia la tienda.
 */
export async function generateSaasGuide(tenantLabel = "Tienda piloto"): Promise<SaasGuide> {
  const progress = await getOnboardingProgress(tenantLabel);
  const template = buildSaasGuideTemplate(progress);

  if (!openAIKeyConfigured()) {
    rememberSaasGuide(template);
    return template;
  }

  return tryOpenAISaasGuide(progress, template);
}
