import { formatAnswersForDisplay } from "@/lib/product-answers-display";
import { normalizeProductQuestionKey } from "@/lib/product-question-key";
import { PRODUCT_ANSWER_STOP, fold, words } from "@/lib/product-answers-text-stop";

export { factLines } from "@/lib/product-answers-text-facts";

export function isPrice(question: string) {
  if (/\b(precio|cuesta|cuestan|vale|valen)\b/.test(question)) return true;
  return /\bcuanto\b/.test(question) && !/\b(mide|pesa|dura|tarda|incluye|trae|demora)\b/.test(question);
}

export function isBarePrice(question: string) {
  return (
    isPrice(question) &&
    words(question).filter((word) => !PRODUCT_ANSWER_STOP.has(word) && word.length >= 4 && !/^(precio|cuesta|cuestan|vale|valen|cuanto)$/.test(word))
      .length === 0
  );
}

export function matchStoredQa(answers: string, raw: string) {
  const key = normalizeProductQuestionKey(raw);
  if (!key) return null;
  const pairs = formatAnswersForDisplay(answers).pairs;
  const hit = pairs.find((pair) => normalizeProductQuestionKey(pair.question) === key);
  return hit?.answer ?? null;
}

export function matchLines(question: string, lines: string[]) {
  const tokens = words(question).filter((word) => word.length >= 4 && !PRODUCT_ANSWER_STOP.has(word));
  if (tokens.length === 0) return [];
  return lines
    .map((line) => {
      const folded = fold(line);
      const score = tokens.filter((token) => folded.includes(token)).length;
      return { line, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.line);
}
