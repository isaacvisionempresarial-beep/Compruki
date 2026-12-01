import type { AnswerableProduct } from "@/lib/product-answers";
import { formatCop } from "@/lib/format";
import type { OwnerAnswerDraft } from "@/server/agent-product-questions-types";
import { parseOpenAIOwnerAnswerDraft } from "@/server/agent-product-questions-template";

const OWNER_ANSWER_SYSTEM = [
  "Eres AG-05 de COMPRUKI (panel dueño, Colombia).",
  "El comprador hizo una pregunta que la ficha no resolvió sola.",
  "Devuelve SOLO JSON: {draft:string, handoff:boolean}.",
  "draft: respuesta corta (≤400 chars) solo con hechos del producto. Español colombiano.",
  "Si no hay hechos suficientes, handoff:true y draft:\"\".",
  "No inventes medidas, materiales, stock ni plazos. No menciones Dropi ni OpenAI.",
  "Pagas al recibir. Envío aparte. Nadie cobra en la tienda web.",
  "Esto es un borrador: un humano lo revisa antes de anotarlo en la ficha.",
].join(" ");

export async function tryOpenAIOwnerAnswer(
  product: AnswerableProduct & { sku: string; title: string },
  question: string,
  template: OwnerAnswerDraft,
): Promise<OwnerAnswerDraft> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const completion = await chatJsonCompletion({
      system: OWNER_ANSWER_SYSTEM,
      user: JSON.stringify({
        question: question.trim().slice(0, 200),
        sku: product.sku,
        title: product.title,
        priceLabel: formatCop(product.price),
        available: product.available,
        variants: product.variants.slice(0, 12),
        sizeKind: product.sizeKind ?? null,
        description: product.description.slice(0, 700),
        highlights: product.highlights.slice(0, 400),
        answers: product.answers.slice(0, 500),
      }),
      maxTokens: 320,
    });

    if (!completion.ok) return template;
    const draft = parseOpenAIOwnerAnswerDraft(completion.text);
    if (!draft) return template;

    return {
      text: draft,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
    };
  } catch {
    return template;
  }
}
