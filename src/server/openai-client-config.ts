import OpenAI from "openai";

export const PROBE_TIMEOUT_MS = 8_000;

/** Modelo por defecto del piloto AG-0. Sobrescribe con OPENAI_MODEL. */
export function openAIModel() {
  const raw = process.env.OPENAI_MODEL?.trim();
  return raw || "gpt-4.1-mini";
}

export function readApiKey() {
  const key = process.env.OPENAI_API_KEY?.trim();
  return key || null;
}

export function openAIKeyConfigured() {
  return Boolean(readApiKey());
}

export function createClient(apiKey: string, timeoutMs = PROBE_TIMEOUT_MS) {
  return new OpenAI({
    apiKey,
    timeout: timeoutMs,
    maxRetries: 0,
  });
}

export function copPerThousandTokens() {
  const raw = Number(process.env.OPENAI_COP_PER_1K_TOKENS ?? "200");
  if (!Number.isFinite(raw) || raw < 0) return 200;
  return Math.min(50_000, raw);
}