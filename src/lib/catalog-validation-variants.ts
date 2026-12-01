import type { ProductDraft } from "@/lib/catalog-types";
import { validSizeName } from "@/lib/catalog-sizes";

export function validateVariants(draft: ProductDraft) {
  if (draft.variants.length > 12) return "Puedes anotar hasta 12 tallas o tamaños.";
  if (draft.variants.length > 0 && draft.sizeKind !== "talla" && draft.sizeKind !== "tamano") return "Elige si el comprador va a escoger una talla o un tamaño.";
  const seen = new Set<string>();
  for (const name of draft.variants) {
    if (!validSizeName(name)) return "Cada talla o tamaño puede tener hasta 24 caracteres: letras, números, punto, guion o barra. Escribe una por línea.";
    const key = name.toLocaleLowerCase("es");
    if (seen.has(key)) return "Hay dos tallas o tamaños con el mismo nombre.";
    seen.add(key);
  }
  return null;
}
