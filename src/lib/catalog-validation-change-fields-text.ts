import type { CatalogProduct, ProductDraft } from "@/lib/catalog-types";
const TEXT_FIELDS = [
  ["title", "Cambió el título.", "Quitó el título."], ["description", "Actualizó la descripción.", "Quitó la descripción."],
  ["highlights", "Actualizó las características y beneficios.", "Quitó las características y beneficios."], ["answers", "Actualizó las respuestas para el comprador.", "Quitó las respuestas para el comprador."],
] as const;
export function textFieldChangeNotes(previous: CatalogProduct, next: ProductDraft) {
  return TEXT_FIELDS.flatMap(([field, set, cleared]) => (previous[field].trim() === next[field].trim() ? [] : [next[field].trim() ? set : cleared]));
}
