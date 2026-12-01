import type { AnswersDisplay } from "@/lib/product-answers-types";

/** Empareja líneas `P:` con la `R:` siguiente; devuelve los pares y los índices consumidos. */
export function extractAnswerPairs(lines: string[]) {
  const pairs: AnswersDisplay["pairs"] = [];
  const consumed = new Set<number>();

  for (let index = 0; index < lines.length; index += 1) {
    if (consumed.has(index)) continue;
    const prompt = lines[index].match(/^P:\s*(.+)$/i);
    if (!prompt) continue;
    const next = lines[index + 1]?.match(/^R:\s*(.+)$/i);
    if (!next) continue;
    const question = prompt[1].trim();
    const answer = next[1].trim();
    if (!question || !answer) continue;
    pairs.push({ question, answer });
    consumed.add(index);
    consumed.add(index + 1);
  }
  return { pairs, consumed };
}
