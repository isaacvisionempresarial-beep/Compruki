import type { SizeKind } from "@/lib/catalog-types";

const SIZE_NAME = /^[\p{L}\p{N}]+(?:[ ./-][\p{L}\p{N}]+)*$/u;

export function isSizeKind(value: unknown): value is SizeKind {
  return value === "talla" || value === "tamano";
}

export function validSizeName(name: string) {
  return name.length > 0 && name.length <= 24 && SIZE_NAME.test(name);
}

export function sizeChoiceLabel(kind: SizeKind | undefined, name: string) {
  const value = name.trim();
  if (!value) return "";
  if (kind === "tamano") return `Tamaño ${value}`;
  if (kind === "talla") return `Talla ${value}`;
  return value;
}

export function sizeChoiceSentence(kind: SizeKind, name: string) {
  const value = name.trim();
  if (!value) {
    return kind === "tamano"
      ? "Elige el tamaño para identificar cuál vas a pedir."
      : "Elige la talla para identificar cuál vas a pedir.";
  }
  return kind === "tamano"
    ? `Vas a pedir el tamaño ${value}. El precio no cambia. Nadie cobra aquí. Todavía no es un pedido.`
    : `Vas a pedir la talla ${value}. El precio no cambia. Nadie cobra aquí. Todavía no es un pedido.`;
}

export function variantFits(variants: string[], variant: string) {
  if (variants.length === 0) return variant === "";
  return variants.includes(variant);
}