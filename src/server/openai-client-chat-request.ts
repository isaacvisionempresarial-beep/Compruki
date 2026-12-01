import { createClient } from "@/server/openai-client-config";

export async function requestJsonChat(apiKey: string, model: string, input: { system: string; user: string; maxTokens?: number }) {
  const client = createClient(apiKey, 20_000);
  return client.chat.completions.create({
    model, temperature: 0.4,
    max_tokens: Math.min(1200, Math.max(200, input.maxTokens ?? 900)),
    response_format: { type: "json_object" },
    messages: [{ role: "system", content: input.system }, { role: "user", content: input.user }],
  });
}
