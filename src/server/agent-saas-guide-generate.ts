import { openAIKeyConfigured } from "@/server/openai-client";
import { rememberSaasGuide, type SaasGuide } from "@/server/agent-saas-guide-types";
import { getOnboardingProgress, scoreLabel } from "@/server/agent-saas-guide-progress";
import { buildSaasGuideTemplate, parseOpenAISaasGuide } from "@/server/agent-saas-guide-template";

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

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const system = [
      "Eres AG-10 Asistente SaaS de COMPRUKI (panel dueño, Colombia).",
      "Devuelve SOLO JSON: {steps:string[], nextFocus:string, supportNote:string}.",
      "steps: 3 a 6 pasos concretos según el progreso. nextFocus: una sola prioridad (≤200).",
      "supportNote: texto corto para pegar en un correo de soporte (≤400). No abras ticket solo.",
      "Usa solo las cifras del usuario. Español colombiano. No menciones Dropi ni OpenAI por nombre.",
      "Deja claro que generar la guía no cobra ni cambia pedidos.",
    ].join(" ");

    const completion = await chatJsonCompletion({
      system,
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