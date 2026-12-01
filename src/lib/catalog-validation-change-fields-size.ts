import type { SizeKind } from "@/lib/catalog-types";

export function sameList(left: string[], right: string[]) {
  return left.length === right.length && left.every((name, index) => name === right[index]);
}

function joinNames(names: string[]) {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}`;
}

export function sizeListSummary(kind: SizeKind | "", names: string[]) {
  if (names.length === 0) return "Quitó las tallas o tamaños.";
  const label = kind === "tamano" ? "los tamaños" : "las tallas";
  return `Quedaron ${label} ${joinNames(names)}.`;
}
