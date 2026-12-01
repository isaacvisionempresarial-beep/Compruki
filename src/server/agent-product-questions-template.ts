import {
  PRODUCT_QUESTION_HANDOFF_REPLY,
  type AnswerableProduct,
} from "@/lib/product-answers";
import { formatCop } from "@/lib/format";
import type { OwnerAnswerDraft } from "@/server/agent-product-questions-types";

export function scrubDraft(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Plantilla corta para el dueño cuando no hay modelo. */
export function buildOwnerAnswerTemplate(product: AnswerableProduct, question: string): OwnerAnswerDraft {
  const bits = [
    product.highlights.trim().slice(0, 120),
    product.description.trim().slice(0, 120),
  ].filter(Boolean);
  const base = bits[0]
    ? `Según la ficha: ${bits[0]}`
    : `El precio publicado es ${formatCop(product.price)}. Pagas al recibir.`;
  return {
    text: scrubDraft(`${base} (Revisa la pregunta: «${question.trim().slice(0, 80)}»).`).slice(0, 400),
    via: "plantilla",
    costEstimateCop: 0,
  };
}

/** Interpreta JSON de borrador AG-05. */
export function parseOpenAIOwnerAnswerDraft(raw: string): string | null {
  try {
    const data = JSON.parse(raw) as { draft?: unknown; handoff?: unknown };
    if (data.handoff === true) return null;
    const draft = typeof data.draft === "string" ? scrubDraft(data.draft).slice(0, 400) : "";
    if (draft.length < 12) return null;
    if (draft === PRODUCT_QUESTION_HANDOFF_REPLY) return null;
    return draft;
  } catch {
    return null;
  }
}
