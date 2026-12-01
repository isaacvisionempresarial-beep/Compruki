export { joinLines, joinNames } from "@/lib/product-answers-text-join";

export const PRODUCT_ANSWER_STOP = new Set([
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
