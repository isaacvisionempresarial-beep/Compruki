import {
  createClient,
  openAIModel,
  openAIKeyConfigured,
  readApiKey,
} from "@/server/openai-client-config";
import { safeOpenAIError } from "@/server/openai-client-errors";
import type { OpenAIProbeResult } from "@/server/openai-client-types";

const PROBE_CACHE_MS = 60_000;

type CacheEntry = {
  at: number;
  result: OpenAIProbeResult;
};

let probeCache: CacheEntry | null = null;

/**
 * Prueba mínima de API (lista de modelos). Sin prompts ni datos de tienda/clientes.
 * Cache ~60s para no golpear la API en cada refresh del panel.
 */
export async function probeOpenAI(options?: { force?: boolean }): Promise<OpenAIProbeResult> {
  const model = openAIModel();
  const keyConfigured = openAIKeyConfigured();
  const now = Date.now();

  if (!options?.force && probeCache && now - probeCache.at < PROBE_CACHE_MS) {
    return probeCache.result;
  }

  if (!keyConfigured) {
    const result: OpenAIProbeResult = {
      ok: false,
      keyConfigured: false,
      detail: "Falta OPENAI_API_KEY en el servidor. El checkout no depende de OpenAI.",
      model,
      checkedAt: new Date().toISOString(),
    };
    probeCache = { at: now, result };
    return result;
  }

  const apiKey = readApiKey();
  if (!apiKey) {
    const result: OpenAIProbeResult = {
      ok: false,
      keyConfigured: false,
      detail: "Falta OPENAI_API_KEY en el servidor. El checkout no depende de OpenAI.",
      model,
      checkedAt: new Date().toISOString(),
    };
    probeCache = { at: now, result };
    return result;
  }

  try {
    const client = createClient(apiKey);
    await client.models.list();
    const result: OpenAIProbeResult = {
      ok: true,
      keyConfigured: true,
      detail: `OpenAI respondió. Modelo configurado: ${model}.`,
      model,
      checkedAt: new Date().toISOString(),
    };
    probeCache = { at: Date.now(), result };
    return result;
  } catch (error) {
    const result: OpenAIProbeResult = {
      ok: false,
      keyConfigured: true,
      detail: `${safeOpenAIError(error)} El checkout no depende de OpenAI.`,
      model,
      checkedAt: new Date().toISOString(),
    };
    probeCache = { at: Date.now(), result };
    return result;
  }
}

/** Solo tests: limpia la cache del probe. */
export function clearOpenAIProbeCache() {
  probeCache = null;
}