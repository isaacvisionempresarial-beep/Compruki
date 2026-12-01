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

export function joinLines(lines: string[]) {
  if (lines.length === 1) return lines[0];
  return `Según la ficha:\n${lines.map((line) => `• ${line}`).join("\n")}`;
}

export function joinNames(names: string[]) {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}`;
}
