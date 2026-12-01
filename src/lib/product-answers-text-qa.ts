import { formatAnswersForDisplay } from "@/lib/product-answers-display";
import { normalizeProductQuestionKey } from "@/lib/product-question-key";

export function matchStoredQa(answers: string, raw: string) {
  const key = normalizeProductQuestionKey(raw);
  if (!key) return null;
  const pairs = formatAnswersForDisplay(answers).pairs;
  const hit = pairs.find((pair) => normalizeProductQuestionKey(pair.question) === key);
  return hit?.answer ?? null;
}
