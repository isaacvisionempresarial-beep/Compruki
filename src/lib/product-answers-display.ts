import { extractAnswerPairs } from "@/lib/product-answers-display-pairs";
import type { AnswersDisplay } from "@/lib/product-answers-types";

const unmark = (line: string) => line.match(/^P:\s*(.+)$/i)?.[1].trim() ?? line.match(/^R:\s*(.+)$/i)?.[1].trim() ?? line;

/** Separa texto libre y pares P:/R: para mostrar al comprador sin el markup interno. */
export function formatAnswersForDisplay(answers: string): AnswersDisplay {
  const lines = answers.split(/\n/).map((line) => line.trim()).filter(Boolean);
  const { pairs, consumed } = extractAnswerPairs(lines);

  const prose = lines
    .filter((_, index) => !consumed.has(index))
    .map(unmark)
    .filter(Boolean)
    .join("\n");

  return { prose, pairs };
}
