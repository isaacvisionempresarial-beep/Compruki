import { copPerThousandTokens, openAIModel, readApiKey } from "@/server/openai-client-config";
import { safeOpenAIError } from "@/server/openai-client-errors";
import { requestJsonChat } from "@/server/openai-client-chat-request";
import type { OpenAIChatResult } from "@/server/openai-client-types";

/** Chat corto con JSON. Solo hechos que el caller ya filtró; sin PII de clientes. */
export async function chatJsonCompletion(input: { system: string; user: string; maxTokens?: number }): Promise<OpenAIChatResult> {
  const apiKey = readApiKey(), model = openAIModel();
  if (!apiKey) return { ok: false, detail: "Falta OPENAI_API_KEY en el servidor." };
  try {
    const completion = await requestJsonChat(apiKey, model, input);
    const text = completion.choices[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false, detail: "OpenAI devolvió una respuesta vacía." };
    const [promptTokens, completionTokens] = [completion.usage?.prompt_tokens ?? 0, completion.usage?.completion_tokens ?? 0];
    const costEstimateCop = Math.max(1, Math.ceil(((promptTokens + completionTokens) / 1000) * copPerThousandTokens()));
    return { ok: true, text, model, promptTokens, completionTokens, costEstimateCop };
  } catch (error) { return { ok: false, detail: safeOpenAIError(error) }; }
}
