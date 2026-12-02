import type { AnswerableProduct } from "@/lib/product-answers-types";
import { answerByKeyword } from "@/lib/product-answers-answer-keywords";
import { PRODUCT_QUESTION_HANDOFF_REPLY } from "@/lib/product-answers-constants";
import { factLines, fold, isBarePrice, joinLines, matchLines, matchStoredQa } from "@/lib/product-answers-text";

export function answerProductQuestion(product: AnswerableProduct, raw: string) {
  const question = fold(raw).trim();
  if (!question) return "Escribe la pregunta.";
  if (/\b(costo|margen|comision|comisiones|ganancia|utilidad)\b/.test(question)) return "Eso no está en la ficha pública.";
  const stored = matchStoredQa(product.answers, raw); if (stored) return stored;
  const matched = matchLines(question, factLines(product));
  if (matched.length > 0 && !isBarePrice(question)) return joinLines(matched);
  const keyword = answerByKeyword(product, question); if (keyword) return keyword;
  return matched.length > 0 ? joinLines(matched) : PRODUCT_QUESTION_HANDOFF_REPLY;
}
