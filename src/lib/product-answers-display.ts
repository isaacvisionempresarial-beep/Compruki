import type { AnswersDisplay } from "@/lib/product-answers-types";

const unmark = (line: string) => line.match(/^P:\s*(.+)$/i)?.[1].trim() ?? line.match(/^R:\s*(.+)$/i)?.[1].trim() ?? line;

/** Separa texto libre y pares P:/R: para mostrar al comprador sin el markup interno. */
export function formatAnswersForDisplay(answers: string): AnswersDisplay {
  const lines = answers.split(/\n/).map((line) => line.trim()).filter(Boolean);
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

  const prose = lines
    .filter((_, index) => !consumed.has(index))
    .map(unmark)
    .filter(Boolean)
    .join("\n");

  return { prose, pairs };
}
