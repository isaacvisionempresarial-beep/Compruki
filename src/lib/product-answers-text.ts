import type { AnswerableProduct } from "@/lib/product-answers-types";
import { formatAnswersForDisplay } from "@/lib/product-answers-display";
import { normalizeProductQuestionKey } from "@/lib/product-question-key";

const STOP = new Set([
  "para",
  "como",
  "esta",
  "este",
  "esto",
  "esos",
  "esas",
  "sobre",
  "tiene",
  "tienen",
  "puede",
  "pueden",
  "cual",
  "cuales",
  "donde",
  "cuando",
  "porque",
  "desde",
  "hasta",
  "entre",
  "tambien",
  "solo",
  "cada",
  "todo",
  "toda",
  "todos",
  "todas",
  "muy",
  "mas",
  "que",
  "con",
  "por",
  "del",
  "los",
  "las",
  "una",
  "unos",
  "unas",
  "sus",
]);

export function fold(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("es");
}

export function words(value: string) {
  return value.split(/[^a-z0-9]+/).filter(Boolean);
}

export function joinLines(lines: string[]) {
  if (lines.length === 1) return lines[0];
  return `Según la ficha:\n${lines.map((line) => `• ${line}`).join("\n")}`;
}

export function joinNames(names: string[]) {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}`;
}

export function isPrice(question: string) {
  if (/\b(precio|cuesta|cuestan|vale|valen)\b/.test(question)) return true;
  return /\bcuanto\b/.test(question) && !/\b(mide|pesa|dura|tarda|incluye|trae|demora)\b/.test(question);
}

export function isBarePrice(question: string) {
  return (
    isPrice(question) &&
    words(question).filter((word) => !STOP.has(word) && word.length >= 4 && !/^(precio|cuesta|cuestan|vale|valen|cuanto)$/.test(word))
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

export function factLines(product: AnswerableProduct) {
  return [product.description, product.highlights, product.answers]
    .flatMap((block) => block.split(/\n/))
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const asReply = line.match(/^R:\s*(.+)$/i);
      if (asReply) return asReply[1].trim();
      return line;
    })
    .filter((line) => line.length > 0 && !/^P:\s*/i.test(line));
}

export function matchLines(question: string, lines: string[]) {
  const tokens = words(question).filter((word) => word.length >= 4 && !STOP.has(word));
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