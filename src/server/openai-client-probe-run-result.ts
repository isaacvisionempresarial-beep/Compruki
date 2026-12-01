import type { OpenAIProbeResult } from "@/server/openai-client-types";

export function openAIProbeMissingKey(model: string, checkedAt: string): OpenAIProbeResult {
  return {
    ok: false,
    keyConfigured: false,
    detail: "Falta OPENAI_API_KEY en el servidor. El checkout no depende de OpenAI.",
    model,
    checkedAt,
  };
}
