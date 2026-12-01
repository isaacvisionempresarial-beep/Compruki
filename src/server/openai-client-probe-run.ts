import {
  createClient,
  openAIModel,
  openAIKeyConfigured,
  readApiKey,
} from "@/server/openai-client-config";
import { safeOpenAIError } from "@/server/openai-client-errors";
import type { OpenAIProbeResult } from "@/server/openai-client-types";
import { openAIProbeMissingKey } from "@/server/openai-client-probe-run-result";

export async function runOpenAIProbe(): Promise<OpenAIProbeResult> {
  const model = openAIModel();
  const keyConfigured = openAIKeyConfigured();
  const checkedAt = new Date().toISOString();

  if (!keyConfigured) return openAIProbeMissingKey(model, checkedAt);

  const apiKey = readApiKey();
  if (!apiKey) return openAIProbeMissingKey(model, checkedAt);

  try {
    const client = createClient(apiKey);
    await client.models.list();
    return {
      ok: true,
      keyConfigured: true,
      detail: `OpenAI respondió. Modelo configurado: ${model}.`,
      model,
      checkedAt,
    };
  } catch (error) {
    return {
      ok: false,
      keyConfigured: true,
      detail: `${safeOpenAIError(error)} El checkout no depende de OpenAI.`,
      model,
      checkedAt,
    };
  }
}
