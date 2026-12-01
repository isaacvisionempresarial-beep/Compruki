import type { AnswerableProduct } from "@/lib/product-answers";
import { formatCop } from "@/lib/format";
import type { OwnerAnswerDraft } from "@/server/agent-product-questions-types";
import { scrubDraft } from "@/server/agent-product-questions-scrub";

export { scrubDraft, parseOpenAIOwnerAnswerDraft } from "@/server/agent-product-questions-scrub";

/** Plantilla corta para el dueño cuando no hay modelo. */
export function buildOwnerAnswerTemplate(product: AnswerableProduct, question: string): OwnerAnswerDraft {
  const bits = [product.highlights.trim().slice(0, 120), product.description.trim().slice(0, 120)].filter(Boolean);
  const base = bits[0] ? `Según la ficha: ${bits[0]}` : `El precio publicado es ${formatCop(product.price)}. Pagas al recibir.`;
  return {
    text: scrubDraft(`${base} (Revisa la pregunta: «${question.trim().slice(0, 80)}»).`).slice(0, 400),
    via: "plantilla", costEstimateCop: 0,
  };
}
