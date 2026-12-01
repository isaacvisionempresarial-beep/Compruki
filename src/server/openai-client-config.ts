import OpenAI from "openai";

export const PROBE_TIMEOUT_MS = 8_000;

/** Modelo por defecto del piloto AG-0. Sobrescribe con OPENAI_MODEL. */
export const openAIModel = () => process.env.OPENAI_MODEL?.trim() || "gpt-4.1-mini";

export const readApiKey = () => process.env.OPENAI_API_KEY?.trim() || null;

export const openAIKeyConfigured = () => Boolean(readApiKey());

export const createClient = (apiKey: string, timeoutMs = PROBE_TIMEOUT_MS) => new OpenAI({ apiKey, timeout: timeoutMs, maxRetries: 0 });

export function copPerThousandTokens() {
  const raw = Number(process.env.OPENAI_COP_PER_1K_TOKENS ?? "200");
  if (!Number.isFinite(raw) || raw < 0) return 200;
  return Math.min(50_000, raw);
}
