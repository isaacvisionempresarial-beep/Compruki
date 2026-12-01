import { PRODUCT_ANSWER_STOP, fold, words } from "@/lib/product-answers-text-stop";

export { factLines } from "@/lib/product-answers-text-facts";
export { isBarePrice, isPrice } from "@/lib/product-answers-text-price";
export { matchStoredQa } from "@/lib/product-answers-text-qa";

export function matchLines(question: string, lines: string[]) {
  const tokens = words(question).filter((word) => word.length >= 4 && !PRODUCT_ANSWER_STOP.has(word));
  if (tokens.length === 0) return [];
  return lines
    .map((line) => ({ line, score: tokens.filter((token) => fold(line).includes(token)).length }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.line);
}
