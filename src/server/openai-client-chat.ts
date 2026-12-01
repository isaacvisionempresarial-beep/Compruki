import {
  copPerThousandTokens,
  createClient,
  openAIModel,
  readApiKey,
} from "@/server/openai-client-config";
import { safeOpenAIError } from "@/server/openai-client-errors";
import type { OpenAIChatResult } from "@/server/openai-client-types";

/** Chat corto con JSON. Solo hechos que el caller ya filtró; sin PII de clientes. */
export async function chatJsonCompletion(input: {
  system: string;
  user: string;
  maxTokens?: number;
}): Promise<OpenAIChatResult> {
  const apiKey = readApiKey();
  if (!apiKey) {
    return { ok: false, detail: "Falta OPENAI_API_KEY en el servidor." };
  }

  const model = openAIModel();
  try {
    const client = createClient(apiKey, 20_000);
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.4,
      max_tokens: Math.min(1200, Math.max(200, input.maxTokens ?? 900)),
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: input.system },
        { role: "user", content: input.user },
      ],
    });
    const text = completion.choices[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false, detail: "OpenAI devolvió una respuesta vacía." };
    const promptTokens = completion.usage?.prompt_tokens ?? 0;
    const completionTokens = completion.usage?.completion_tokens ?? 0;
    const total = promptTokens + completionTokens;
    const costEstimateCop = Math.max(1, Math.ceil((total / 1000) * copPerThousandTokens()));
    return {
      ok: true,
      text,
      model,
      promptTokens,
      completionTokens,
      costEstimateCop,
    };
  } catch (error) {
    return { ok: false, detail: safeOpenAIError(error) };
  }
}